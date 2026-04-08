// ── mac-dashboard-template — Rust backend ────────────────────────────────
//
// This file contains two documented command patterns. Add your own below.
//
// Pattern 1: get_app_info — return structured data to the frontend
// Pattern 2: run_command  — execute a shell command, return its output
//
// Register new commands in the invoke_handler at the bottom of run().
// Call from React: invoke<ReturnType>('command_name', { arg: value })

use serde::{Deserialize, Serialize};

// ── Data types ────────────────────────────────────────────────────────────
// Define your own structs here and derive Serialize so they can be returned
// to the frontend as JSON.

/// Basic information about the running app and host environment.
/// Returned by get_app_info.
#[derive(Serialize, Deserialize)]
pub struct AppInfo {
    pub app_name: String,
    pub platform: String,
    pub arch: String,
    pub home_dir: String,
}

/// The result of running a shell command.
/// Returned by run_command.
#[derive(Serialize, Deserialize)]
pub struct CommandResult {
    pub stdout: String,
    pub stderr: String,
    pub exit_code: i32,
}

// ── Commands ──────────────────────────────────────────────────────────────

/// Pattern 1 — Return structured data.
/// Returns app identity and host system info. Good starting point for any
/// dashboard that needs to know where it's running.
///
/// React usage: const info = await invoke<AppInfo>('get_app_info')
#[tauri::command]
fn get_app_info() -> Result<AppInfo, String> {
    Ok(AppInfo {
        app_name: "{{APP_NAME}}".to_string(),
        platform: std::env::consts::OS.to_string(),
        arch: std::env::consts::ARCH.to_string(),
        home_dir: std::env::var("HOME").unwrap_or_else(|_| "~".to_string()),
    })
}

/// Pattern 2 — Run a shell command and return its output.
/// Uses `bash -l -c` so your full PATH (Homebrew, nvm, pyenv, etc.) is available.
/// The login shell flag (-l) is required on macOS for PATH to include /usr/local/bin.
///
/// React usage: const result = await invoke<CommandResult>('run_command', { cmd: 'echo hello' })
///
/// Note: validate or restrict `cmd` before exposing this to user input.
#[tauri::command]
async fn run_command(app: tauri::AppHandle, cmd: String) -> Result<CommandResult, String> {
    use tauri_plugin_shell::ShellExt;

    let output = app
        .shell()
        .command("bash")
        .args(["-l", "-c", &cmd])
        .output()
        .await
        .map_err(|e| format!("Failed to spawn command: {}", e))?;

    Ok(CommandResult {
        stdout: String::from_utf8_lossy(&output.stdout).to_string(),
        stderr: String::from_utf8_lossy(&output.stderr).to_string(),
        exit_code: output.status.code().unwrap_or(-1),
    })
}

// ── Add your commands here ────────────────────────────────────────────────
// Example:
//
// #[tauri::command]
// fn my_command(input: String) -> Result<String, String> {
//     Ok(format!("Got: {}", input))
// }

// ── App entry ─────────────────────────────────────────────────────────────

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![
            get_app_info,
            run_command,
            // Register new commands here
        ])
        .run(tauri::generate_context!())
        .expect("error while running {{APP_NAME}}");
}
