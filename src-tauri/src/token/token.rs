use std::fmt;

/// Every meaningful symbol the expression can contain
#[derive(Debug, Clone, PartialEq, Copy)]
/// Represents a number or operator in a mathematical expression
pub enum Token {
    /// A numeric value
    Number(f64),
    /// An operator (+, -, *, /, ^)
    Op(Operator),
    /// Left parenthesis '('
    LeftParen,
    /// Right parenthesis ')'
    RightParen,
}

/// A binary operator with precedence and associativity rules
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
/// Represents all operators (+, -, *, /, ^)
pub enum Operator {
    /// Addition
    Add,
    /// Subtraction
    Sub,
    /// Multiplication
    Mul,
    /// Division
    Div,
    /// Exponentiation
    Pow,
}

///
#[derive(Debug, PartialEq)]
pub enum Associativity {
    ///
    Left,
    ///
    Right,
}

impl Operator {
    /// Get the precedence level (higher = evaluated first)
    pub fn precedence(self) -> u8 {
        match self {
            Operator::Add | Operator::Sub => 1,
            Operator::Mul | Operator::Div => 2,
            Operator::Pow => 3,
        }
    }

    /// Get the associativity rule
    pub fn associativity(self) -> Associativity {
        match self {
            Operator::Pow => Associativity::Right,
            _ => Associativity::Left,
        }
    }

    /// Apply the operator to two operands
    pub fn apply(self, a: f64, b: f64) -> Result<f64, super::super::error::CalcError> {
        match self {
            Operator::Add => Ok(a + b),
            Operator::Sub => Ok(a - b),
            Operator::Mul => Ok(a * b),
            Operator::Pow => Ok(a.powf(b)),
            Operator::Div => {
                if b == 0.0 {
                    Err(super::super::error::CalcError::DivisionByZero)
                } else {
                    Ok(a / b)
                }
            }
        }
    }

    /// Convert operator to its character representation
    pub fn to_char(self) -> char {
        match self {
            Operator::Add => '+',
            Operator::Sub => '-',
            Operator::Mul => '*',
            Operator::Div => '/',
            Operator::Pow => '^',
        }
    }
}

impl fmt::Display for Operator {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}", self.to_char())
    }
}

impl TryFrom<char> for Operator {
    type Error = super::error::TokenError;

    fn try_from(ch: char) -> Result<Self, Self::Error> {
        match ch {
            '+' => Ok(Operator::Add),
            '-' => Ok(Operator::Sub),
            '*' => Ok(Operator::Mul),
            '/' => Ok(Operator::Div),
            '^' => Ok(Operator::Pow),
            _ => Err(super::error::TokenError::InvalidOperator(ch)),
        }
    }
}
