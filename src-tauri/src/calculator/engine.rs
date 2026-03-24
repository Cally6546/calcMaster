use crate::parser::{Tokenizer, ShuntingYard};
use crate::evaluator::PostfixEvaluator;
use crate::error::CalcError;

/// Main calculator interface with convenience methods
#[derive(Debug, Default)]
pub struct Calculator;

impl Calculator {
    /// Create a new calculator instance
    pub fn new() -> Self {
        Self
    }

    /// Evaluate a mathematical expression
    ///
    /// # Examples
    ///
    /// ```
    /// use calculator_lib::Calculator;
    ///
    /// let result = Calculator::evaluate("2 + 3 * 4").unwrap();
    /// assert_eq!(result, 14.0);
    /// ```
    pub fn evaluate(expression: &str) -> Result<f64, CalcError> {
        let tokens = Tokenizer::tokenize(expression)?;
        let postfix = ShuntingYard::convert(tokens)?;
        let result = PostfixEvaluator::evaluate(postfix)?;
        Ok(result)
    }

    /// Evaluate with custom configuration (reserved for future extensions)
    pub fn evaluate_with_config(&self, expression: &str) -> Result<f64, CalcError> {
        Self::evaluate(expression)
    }

    /// Check if an expression is valid without evaluating it
    pub fn validate(expression: &str) -> Result<(), CalcError> {
        let tokens = Tokenizer::tokenize(expression)?;
        ShuntingYard::convert(tokens)?;
        Ok(())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_basic_operations() {
        assert_eq!(Calculator::evaluate("1+2").unwrap(), 3.0);
        assert_eq!(Calculator::evaluate("5-3").unwrap(), 2.0);
        assert_eq!(Calculator::evaluate("4*3").unwrap(), 12.0);
        assert_eq!(Calculator::evaluate("10/2").unwrap(), 5.0);
        assert_eq!(Calculator::evaluate("2^3").unwrap(), 8.0);
    }

    #[test]
    fn test_precedence() {
        assert_eq!(Calculator::evaluate("2+3*4").unwrap(), 14.0);
        assert_eq!(Calculator::evaluate("10-5/2").unwrap(), 7.5);
        assert_eq!(Calculator::evaluate("2^3*2").unwrap(), 16.0);
    }

    #[test]
    fn test_parentheses() {
        assert_eq!(Calculator::evaluate("(2+3)*4").unwrap(), 20.0);
        assert_eq!(Calculator::evaluate("2*(3+4)").unwrap(), 14.0);
        assert_eq!(Calculator::evaluate("(2+3)*(4+5)").unwrap(), 45.0);
    }

    #[test]
    fn test_complex_expressions() {
        assert_eq!(Calculator::evaluate("2+3*4-5").unwrap(), 9.0);
        assert_eq!(Calculator::evaluate("(2+3)*(4-5)").unwrap(), -5.0);
        assert_eq!(Calculator::evaluate("2^3+4*5").unwrap(), 28.0);
    }

    #[test]
    fn test_whitespace_handling() {
        assert_eq!(Calculator::evaluate("  2  +  3  ").unwrap(), 5.0);
        assert_eq!(Calculator::evaluate("\n2\t+\n3\n").unwrap(), 5.0);
    }
}
