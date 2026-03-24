use std::iter::Peekable;
use std::str::Chars;

use crate::token::{Token, Operator};
use crate::error::CalcError;

/// Converts a raw string into a sequence of typed tokens
pub struct Tokenizer;

impl Tokenizer {
    /// Tokenize an expression string
    pub fn tokenize(input: &str) -> Result<Vec<Token>, CalcError> {
        if input.trim().is_empty() {
            return Err(CalcError::EmptyExpression);
        }

        let mut tokens = Vec::new();
        let mut chars = input.chars().peekable();

        while let Some(&ch) = chars.peek() {
            match ch {
                ' ' | '\n' | '\t' => {
                    chars.next();
                }

                '0'..='9' | '.' => {
                    let number = Self::collect_number(&mut chars);
                    tokens.push(Token::Number(number));
                }

                '+' | '-' | '*' | '/' | '^' => {
                    chars.next();
                    let operator = Operator::try_from(ch)
                        .map_err(|_| CalcError::UnknownCharacter(ch))?;
                    tokens.push(Token::Op(operator));
                }

                '(' => {
                    chars.next();
                    tokens.push(Token::LeftParen);
                }

                ')' => {
                    chars.next();
                    tokens.push(Token::RightParen);
                }

                other => return Err(CalcError::UnknownCharacter(other)),
            }
        }

        Ok(tokens)
    }

    /// Greedily reads digits and at most one decimal point into an f64
    fn collect_number(chars: &mut Peekable<Chars<'_>>) -> f64 {
        let mut buf = String::new();

        while let Some(&ch) = chars.peek() {
            if ch.is_ascii_digit() || ch == '.' {
                buf.push(ch);
                chars.next();
            } else {
                break;
            }
        }

        buf.parse().unwrap_or(0.0)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_tokenize_numbers() {
        let tokens = Tokenizer::tokenize("123").unwrap();
        assert_eq!(tokens.len(), 1);
        assert!(matches!(tokens[0], Token::Number(123.0)));
    }

    #[test]
    fn test_tokenize_operators() {
        let tokens = Tokenizer::tokenize("1+2*3").unwrap();
        assert_eq!(tokens.len(), 5);
        assert!(matches!(tokens[1], Token::Op(Operator::Add)));
        assert!(matches!(tokens[3], Token::Op(Operator::Mul)));
    }

    #[test]
    fn test_tokenize_parentheses() {
        let tokens = Tokenizer::tokenize("(1+2)").unwrap();
        assert_eq!(tokens.len(), 5);
        assert!(matches!(tokens[0], Token::LeftParen));
        assert!(matches!(tokens[4], Token::RightParen));
    }

    #[test]
    fn test_empty_expression() {
        let result = Tokenizer::tokenize("");
        assert!(matches!(result, Err(CalcError::EmptyExpression)));
    }
}
