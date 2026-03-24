use thiserror::Error;

/// Errors related to tokens (operators, numbers, parentheses)
#[derive(Error, Debug, Clone, PartialEq)]
pub enum TokenError {
    #[error("Invalid operator: '{0}'")]
    InvalidOperator(char),

    #[error("Unexpected token: '{0}'")]
    UnexpectedToken(String),

    #[error("Empty token stream")]
    EmptyTokens,
}

impl TokenError {
    /// Returns a friendly message for UI
    pub fn user_message(&self) -> String {
        match self {
            TokenError::InvalidOperator(c) => format!("Invalid operator '{}'", c),
            TokenError::UnexpectedToken(token) => format!("Unexpected token '{}'", token),
            TokenError::EmptyTokens => "No tokens found in expression".to_string(),
        }
    }
}
