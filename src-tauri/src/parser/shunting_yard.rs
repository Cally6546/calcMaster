use std::collections::VecDeque;

use crate::token::{Token, Operator, Associativity};
use crate::error::CalcError;

/// Implements Dijkstra's shunting-yard algorithm for infix to postfix conversion
pub struct ShuntingYard;

impl ShuntingYard {
    /// Convert infix tokens to postfix (Reverse Polish Notation)
    pub fn convert(tokens: Vec<Token>) -> Result<VecDeque<Token>, CalcError> {
        let mut output: VecDeque<Token> = VecDeque::new();
        let mut op_stack: Vec<Token> = Vec::new();

        for token in tokens {
            match token {
                Token::Number(_) => {
                    output.push_back(token);
                }

                Token::Op(incoming_op) => {
                    // Pop operators with higher or equal precedence
                    while let Some(Token::Op(top_op)) = op_stack.last().copied() {
                        let should_pop = match incoming_op.associativity() {
                            Associativity::Left => top_op.precedence() >= incoming_op.precedence(),
                            Associativity::Right => top_op.precedence() > incoming_op.precedence(),
                        };

                        if should_pop {
                            if let Some(popped) = op_stack.pop() {
                                output.push_back(popped);
                            }
                        } else {
                            break;
                        }
                    }
                    op_stack.push(token);
                }

                Token::LeftParen => {
                    op_stack.push(token);
                }

                Token::RightParen => {
                    // Pop until matching left parenthesis
                    let mut found = false;
                    while let Some(top) = op_stack.pop() {
                        if top == Token::LeftParen {
                            found = true;
                            break;
                        }
                        output.push_back(top);
                    }

                    if !found {
                        return Err(CalcError::MismatchedParentheses);
                    }
                }
            }
        }

        // Flush remaining operators
        while let Some(op) = op_stack.pop() {
            if op == Token::LeftParen {
                return Err(CalcError::MismatchedParentheses);
            }
            output.push_back(op);
        }

        Ok(output)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::parser::Tokenizer;

    #[test]
    fn test_simple_addition() {
        let tokens = Tokenizer::tokenize("1+2").unwrap();
        let postfix = ShuntingYard::convert(tokens).unwrap();

        let postfix_vec: Vec<_> = postfix.into_iter().collect();
        assert_eq!(postfix_vec.len(), 3);
        assert!(matches!(postfix_vec[0], Token::Number(1.0)));
        assert!(matches!(postfix_vec[1], Token::Number(2.0)));
        assert!(matches!(postfix_vec[2], Token::Op(Operator::Add)));
    }

    #[test]
    fn test_precedence() {
        let tokens = Tokenizer::tokenize("1+2*3").unwrap();
        let postfix = ShuntingYard::convert(tokens).unwrap();

        let postfix_vec: Vec<_> = postfix.into_iter().collect();
        assert_eq!(postfix_vec.len(), 5);
        // Should output: 1 2 3 * +
        assert!(matches!(postfix_vec[2], Token::Number(3.0)));
        assert!(matches!(postfix_vec[3], Token::Op(Operator::Mul)));
        assert!(matches!(postfix_vec[4], Token::Op(Operator::Add)));
    }

    #[test]
    fn test_parentheses() {
        let tokens = Tokenizer::tokenize("(1+2)*3").unwrap();
        let postfix = ShuntingYard::convert(tokens).unwrap();

        let postfix_vec: Vec<_> = postfix.into_iter().collect();
        // Should output: 1 2 + 3 *
        assert!(matches!(postfix_vec[2], Token::Op(Operator::Add)));
        assert!(matches!(postfix_vec[3], Token::Number(3.0)));
        assert!(matches!(postfix_vec[4], Token::Op(Operator::Mul)));
    }
}
