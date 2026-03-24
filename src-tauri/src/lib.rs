pub mod token;
pub mod parser;
pub mod evaluator;
pub mod error;
pub mod calculator;

// Re-export commonly used types
pub use calculator::Calculator;
pub use error::CalcError;


#[tauri::command]
fn evaluate_expression(expr: &str) -> String {
    match Calculator::evaluate(expr) {
        Ok(val) => val.to_string(),          // Return the number as string
        Err(err) => err.user_message(),      // Return friendly error message
    }
}

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet, evaluate_expression])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
