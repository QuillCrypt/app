#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let mut builder = tauri::Builder::default();

    #[cfg(desktop)]
    {
        builder = builder.plugin(tauri_plugin_single_instance::init(|_app, _args, _cwd| {}));
    }

    builder
        .plugin(tauri_plugin_deep_link::init())
        .plugin(tauri_plugin_os::init())
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }

            #[cfg(any(windows, target_os = "linux"))]
            {
                use tauri_plugin_deep_link::DeepLinkExt;
                app.deep_link().register_all()?;
            }

            #[cfg(target_os = "android")]
            {
                let ctx = ndk_context::android_context();
                let vm = unsafe { jni::JavaVM::from_raw(ctx.vm().cast()) }.unwrap();
                let context_global;
                let loader_global;

                {
                    let mut env = vm.attach_current_thread().unwrap();
                    let context = unsafe { jni::objects::JObject::from_raw(ctx.context().cast()) };
                    let loader = env
                        .call_method(&context, "getClassLoader", "()Ljava/lang/ClassLoader;", &[])
                        .unwrap()
                        .l()
                        .unwrap();
                    context_global = env.new_global_ref(&context).unwrap();
                    loader_global = env.new_global_ref(loader).unwrap();
                    // env (AttachGuard) dropped here, borrow on vm ends
                }

                rustls_platform_verifier::android::init_with_refs(
                    vm,
                    context_global,
                    loader_global,
                );
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
