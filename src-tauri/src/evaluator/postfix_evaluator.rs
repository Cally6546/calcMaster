use std::collections::VecDeque;

use crate::token::Token;
use crate::error::CalcError;

/// Evaluates postfix (Reverse Polish Notation) expressions
pub struct PostfixEvaluator;

impl PostfixEvaluator {
    /// Evaluate a postfix token stream
    pub fn evaluate(postfix: VecDeque<Token>) -> Result<f64, CalcError> {
        let mut stack: Vec<f64> = Vec::new();

        for token in postfix {
            match token {
                Token::Number(n) => stack.push(n),

                Token::Op(op) => {
                    let b = stack.pop().ok_or_else(|| {
                        CalcError::NotEnoughOperands(op.to_char())
                    })?;

                    let a = stack.pop().ok_or_else(|| {
                        CalcError::NotEnoughOperands(op.to_char())
                    })?;

                    let result = op.apply(a, b)?;
                    stack.push(result);
                }

                _ => return Err(CalcError::InvalidExpression("Unexpected token".to_string())),
            }
        }

        if stack.len() != 1 {
            return Err(CalcError::InvalidExpression("Expression didn't evaluate to a single value".to_string()));
        }

        stack.pop().ok_or(CalcError::InvalidExpression("No result".to_string()))
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{parser::{Tokenizer, ShuntingYard}, token::Operator};

    #[test]
    fn test_simple_evaluation() {
        let tokens = Tokenizer::tokenize("2+3").unwrap();
        let postfix = ShuntingYard::convert(tokens).unwrap();
        let result = PostfixEvaluator::evaluate(postfix).unwrap();

        assert_eq!(result, 5.0);
    }

    #[test]
    fn test_complex_expression() {
        let tokens = Tokenizer::tokenize("2+3*4").unwrap();
        let postfix = ShuntingYard::convert(tokens).unwrap();
        let result = PostfixEvaluator::evaluate(postfix).unwrap();

        assert_eq!(result, 14.0);
    }

    #[test]
    fn test_parentheses() {
        let tokens = Tokenizer::tokenize("(2+3)*4").unwrap();
        let postfix = ShuntingYard::convert(tokens).unwrap();
        let result = PostfixEvaluator::evaluate(postfix).unwrap();

        assert_eq!(result, 20.0);
    }

    #[test]
    fn test_division_by_zero() {
        let tokens = Tokenizer::tokenize("5/0").unwrap();
        let postfix = ShuntingYard::convert(tokens).unwrap();
        let result = PostfixEvaluator::evaluate(postfix);

        assert!(matches!(result, Err(CalcError::DivisionByZero)));
    }

    #[test]
    fn test_power() {
        let tokens = Tokenizer::tokenize("2^3").unwrap();
        let postfix = ShuntingYard::convert(tokens).unwrap();
        let result = PostfixEvaluator::evaluate(postfix).unwrap();

        assert_eq!(result, 8.0);
    }
}
