use std::fmt;
use thiserror::Error;

#[derive(Error, Debug, Clone, PartialEq)]
pub enum CalcError {
    #[error("Unknown character: '{0}'")]
    UnknownCharacter(char),

    #[error("Mismatched parentheses in expression")]
    MismatchedParentheses,

    #[error("Division by zero")]
    DivisionByZero,

    #[error("Invalid expression: {0}")]
    InvalidExpression(String),

    #[error("Expected number but found: {0}")]
    ExpectedNumber(String),

    #[error("Expected operator but found: {0}")]
    ExpectedOperator(String),

    #[error("Empty expression")]
    EmptyExpression,

    #[error("Too many numbers in expression")]
    TooManyOperands,

    #[error("Not enough operands for operator {0}")]
    NotEnoughOperands(char),
}

impl CalcError {
    /// Get a user-friendly error message
    pub fn user_message(&self) -> String {
        match self {
            CalcError::UnknownCharacter(c) => format!("Unknown character '{}' in expression", c),
            CalcError::MismatchedParentheses => "Check your parentheses - they don't match".to_string(),
            CalcError::DivisionByZero => "Cannot divide by zero".to_string(),
            CalcError::InvalidExpression(msg) => format!("Invalid expression: {}", msg),
            CalcError::ExpectedNumber(token) => format!("Expected number but found '{}'", token),
            CalcError::ExpectedOperator(token) => format!("Expected operator but found '{}'", token),
            CalcError::EmptyExpression => "Expression is empty".to_string(),
            CalcError::TooManyOperands => "Too many numbers in expression".to_string(),
            CalcError::NotEnoughOperands(op) => format!("Not enough operands for operator '{}'", op),
        }
    }
}
