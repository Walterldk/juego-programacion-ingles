import React, { useState, useEffect, useCallback } from 'react';
import { Play, Clock, Trophy, Target, Zap, Code, Database, Cpu, RefreshCw } from 'lucide-react';
import './App.css';

const App = () => {
  // Extended question bank with varying difficulty levels
  const questionBank = [
    // Easy Level (1-5)
    {
      id: 1,
      question: "Which of the following is NOT a primitive data type in JavaScript?",
      options: ["string", "number", "array", "boolean"],
      correct: 2,
      difficulty: 1,
      explanation: "Array is a reference type, not a primitive data type in JavaScript."
    },
    {
      id: 2,
      question: "What does HTML stand for?",
      options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
      correct: 0,
      difficulty: 1,
      explanation: "HTML stands for Hyper Text Markup Language."
    },
    {
      id: 3,
      question: "Which SQL command is used to retrieve data from a database?",
      options: ["GET", "SELECT", "FETCH", "RETRIEVE"],
      correct: 1,
      difficulty: 1,
      explanation: "SELECT is the SQL command used to retrieve data from a database."
    },
    {
      id: 4,
      question: "What is the time complexity of accessing an element in an array by index?",
      options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
      correct: 2,
      difficulty: 1,
      explanation: "Array access by index is O(1) - constant time complexity."
    },
    {
      id: 5,
      question: "Which of these is a NoSQL database?",
      options: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
      correct: 2,
      difficulty: 1,
      explanation: "MongoDB is a popular NoSQL database."
    },
    
    // Medium Level (6-13)
    {
      id: 6,
      question: "In React, what is the purpose of useEffect hook?",
      options: ["To manage state", "To handle side effects", "To create components", "To optimize performance"],
      correct: 1,
      difficulty: 2,
      explanation: "useEffect is used to handle side effects in functional components."
    },
    {
      id: 7,
      question: "What design pattern is commonly used in Redux?",
      options: ["Observer", "Flux", "Singleton", "Factory"],
      correct: 1,
      difficulty: 2,
      explanation: "Redux is based on the Flux architecture pattern."
    },
    {
      id: 8,
      question: "Which of these is NOT a principle of SOLID?",
      options: ["Single Responsibility", "Open/Closed", "Dependency Inversion", "Don't Repeat Yourself"],
      correct: 3,
      difficulty: 2,
      explanation: "DRY (Don't Repeat Yourself) is not part of SOLID principles."
    },
    {
      id: 9,
      question: "What is the space complexity of merge sort?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      correct: 2,
      difficulty: 2,
      explanation: "Merge sort requires O(n) additional space for the temporary arrays."
    },
    {
      id: 10,
      question: "In Docker, what is the difference between a container and an image?",
      options: ["No difference", "Container is running instance of image", "Image is smaller than container", "Container stores data permanently"],
      correct: 1,
      difficulty: 2,
      explanation: "A container is a running instance of a Docker image."
    },
    {
      id: 11,
      question: "What does ACID stand for in database transactions?",
      options: ["Atomic, Consistent, Isolated, Durable", "Async, Concurrent, Independent, Dynamic", "Abstract, Concrete, Interface, Data", "Active, Cached, Indexed, Distributed"],
      correct: 0,
      difficulty: 2,
      explanation: "ACID stands for Atomicity, Consistency, Isolation, and Durability."
    },
    {
      id: 12,
      question: "Which HTTP status code indicates a successful POST request that created a resource?",
      options: ["200", "201", "204", "301"],
      correct: 1,
      difficulty: 2,
      explanation: "HTTP 201 Created indicates successful resource creation."
    },
    {
      id: 13,
      question: "What is the main advantage of using async/await over Promise chains?",
      options: ["Better performance", "Cleaner, more readable code", "Automatic error handling", "Parallel execution"],
      correct: 1,
      difficulty: 2,
      explanation: "Async/await provides cleaner, more readable asynchronous code."
    },
    
    // Hard Level (14-25)
    {
      id: 14,
      question: "In functional programming, what is a monad?",
      options: ["A type of loop", "A design pattern for handling context", "A database connection", "A sorting algorithm"],
      correct: 1,
      difficulty: 3,
      explanation: "A monad is a design pattern that provides a way to wrap values and chain operations while handling context."
    },
    {
      id: 15,
      question: "What is the time complexity of building a suffix tree for a string of length n?",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(n³)"],
      correct: 0,
      difficulty: 3,
      explanation: "A suffix tree can be built in O(n) time using Ukkonen's algorithm."
    },
    {
      id: 16,
      question: "In distributed systems, what does the CAP theorem state?",
      options: ["You can have Consistency, Availability, and Partition tolerance", "You can only guarantee 2 out of 3: Consistency, Availability, Partition tolerance", "Centralized systems are always better", "All distributed systems must be consistent"],
      correct: 1,
      difficulty: 3,
      explanation: "CAP theorem states you can only guarantee 2 out of 3: Consistency, Availability, and Partition tolerance."
    },
    {
      id: 17,
      question: "What is the Byzantine Generals Problem in distributed computing?",
      options: ["Network latency issues", "Achieving consensus with potentially malicious nodes", "Load balancing algorithms", "Database replication strategies"],
      correct: 1,
      difficulty: 3,
      explanation: "The Byzantine Generals Problem deals with achieving consensus in the presence of potentially malicious or unreliable nodes."
    },
    {
      id: 18,
      question: "In compiler design, what is the purpose of the symbol table?",
      options: ["Store machine code", "Track variable declarations and scope", "Optimize loops", "Handle memory allocation"],
      correct: 1,
      difficulty: 3,
      explanation: "The symbol table tracks identifiers, their types, scope, and other attributes during compilation."
    },
    {
      id: 19,
      question: "What is the difference between optimistic and pessimistic locking?",
      options: ["Performance vs security", "Memory usage patterns", "Assuming conflicts will/won't occur", "Local vs distributed systems"],
      correct: 2,
      difficulty: 3,
      explanation: "Optimistic locking assumes conflicts are rare, pessimistic locking assumes they're common."
    },
    {
      id: 20,
      question: "In machine learning, what is the vanishing gradient problem?",
      options: ["Overfitting in deep networks", "Gradients become too small in deep networks", "Memory overflow during training", "Dataset size limitations"],
      correct: 1,
      difficulty: 3,
      explanation: "Vanishing gradient problem occurs when gradients become exponentially small in deep networks, hindering learning in early layers."
    }
  ];

  const [gameState, setGameState] = useState('menu');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showAnswer, setShowAnswer] = useState(false);
  const [gameStats, setGameStats] = useState({ correct: 0, incorrect: 0 });
  const [isAnswered, setIsAnswered] = useState(false);

  // Audio context for sound effects
  const playSound = useCallback((type) => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      if (type === 'correct') {
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
      } else {
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(466.16, audioContext.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(415.30, audioContext.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.6);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.6);
      }
    } catch (error) {
      console.log('Audio not supported');
    }
  }, []);

  // Shuffle and select 20 questions with progressive difficulty
  const selectQuestions = useCallback(() => {
    const easyQuestions = questionBank.filter(q => q.difficulty === 1);
    const mediumQuestions = questionBank.filter(q => q.difficulty === 2);
    const hardQuestions = questionBank.filter(q => q.difficulty === 3);
    
    const shuffleArray = (array) => {
      const newArray = [...array];
      for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
      }
      return newArray;
    };
    
    const selected = [
      ...shuffleArray(easyQuestions).slice(0, 5),
      ...shuffleArray(mediumQuestions).slice(0, 10),
      ...shuffleArray(hardQuestions).slice(0, 5)
    ];
    
    return shuffleArray(selected);
  }, []);

  // Timer effect
  useEffect(() => {
    let interval;
    if (gameState === 'playing' && timeLeft > 0 && !showAnswer) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !showAnswer) {
      setShowAnswer(true);
      setIsAnswered(true);
      setGameStats(prev => ({ ...prev, incorrect: prev.incorrect + 1 }));
      playSound('incorrect');
    }
    return () => clearInterval(interval);
  }, [gameState, timeLeft, showAnswer, playSound]);

  const startGame = () => {
    const questions = selectQuestions();
    setSelectedQuestions(questions);
    setGameState('playing');
    setCurrentQuestionIndex(0);
    setScore(0);
    setTimeLeft(30);
    setShowAnswer(false);
    setSelectedAnswer(null);
    setGameStats({ correct: 0, incorrect: 0 });
    setIsAnswered(false);
  };

  const handleAnswerSelect = (answerIndex) => {
    if (showAnswer || isAnswered) return;
    
    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    
    const isCorrect = answerIndex === selectedQuestions[currentQuestionIndex].correct;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      setGameStats(prev => ({ ...prev, correct: prev.correct + 1 }));
      playSound('correct');
    } else {
      setGameStats(prev => ({ ...prev, incorrect: prev.incorrect + 1 }));
      playSound('incorrect');
    }
    
    setTimeout(() => {
      setShowAnswer(true);
    }, 500);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < selectedQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setTimeLeft(30);
      setShowAnswer(false);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setGameState('result');
    }
  };

  const resetGame = () => {
    setGameState('menu');
  };

  const currentQuestion = selectedQuestions[currentQuestionIndex];

  if (gameState === 'menu') {
    return (
      <div className="app-container">
        <div className="background-overlay"></div>
        <div className="content-wrapper">
          {/* Animated background elements */}
          <div className="bg-element bg-element-1"></div>
          <div className="bg-element bg-element-2"></div>
          <div className="bg-element bg-element-3"></div>
          
          <div className="main-card">
            <div className="title-section">
              <Code className="title-icon" />
              <h1 className="main-title">CodeMaster</h1>
            </div>
            
            <div className="hashtags-section">
              <div className="hashtag">
                <span>#WALTER</span>
              </div>
              <div className="hashtag purple">
                <span>#RANDY</span>
              </div>
              <div className="hashtag green">
                <span>#SEBASTIAN</span>
              </div>
            </div>
            
            <p className="description">
              Test your programming knowledge with 20 challenging questions. 
              Each question gets progressively harder with only 30 seconds to answer!
            </p>
            
            <div className="stats-grid">
              <div className="stat-card blue">
                <Clock className="stat-icon blue" />
                <div className="stat-number">30s</div>
                <div className="stat-label">Per Question</div>
              </div>
              <div className="stat-card purple">
                <Target className="stat-icon purple" />
                <div className="stat-number">20</div>
                <div className="stat-label">Questions</div>
              </div>
              <div className="stat-card green">
                <Zap className="stat-icon green" />
                <div className="stat-number">3</div>
                <div className="stat-label">Difficulty Levels</div>
              </div>
              <div className="stat-card orange">
                <Database className="stat-icon orange" />
                <div className="stat-number">∞</div>
                <div className="stat-label">Random Questions</div>
              </div>
            </div>
            
            <button onClick={startGame} className="start-button">
              <Play className="start-button-icon" />
              <span>Start Challenge</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'playing' && currentQuestion) {
    const progress = ((currentQuestionIndex + 1) / selectedQuestions.length) * 100;
    const difficultyClass = {
      1: 'difficulty-easy',
      2: 'difficulty-medium',
      3: 'difficulty-hard'
    };
    const difficultyLabel = {
      1: 'Easy',
      2: 'Medium',
      3: 'Hard'
    };

    return (
      <div className="game-container">
        <div className="background-overlay"></div>
        
        <div className="game-content">
          <div className="progress-section">
            <div className="progress-info">
              <span className="progress-text">
                Question {currentQuestionIndex + 1} of {selectedQuestions.length}
              </span>
              <div className={`difficulty-badge ${difficultyClass[currentQuestion.difficulty]}`}>
                {difficultyLabel[currentQuestion.difficulty]}
              </div>
            </div>
            <div className="score-text">Score: {score}</div>
          </div>
          
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="game-content">
          <div className="question-card">
            <div className="timer-container">
              <div className={`timer ${timeLeft <= 5 ? 'danger' : 'normal'}`}>
                <span className={`timer-text ${timeLeft <= 5 ? 'danger' : 'normal'}`}>
                  {timeLeft}
                </span>
              </div>
            </div>

            <h2 className="question-text">
              {currentQuestion.question}
            </h2>

            <div className="options-grid">
              {currentQuestion.options.map((option, index) => {
                let buttonClass = 'option-button';
                
                if (showAnswer) {
                  if (index === currentQuestion.correct) {
                    buttonClass += ' correct';
                  } else if (selectedAnswer === index) {
                    buttonClass += ' incorrect';
                  }
                } else if (selectedAnswer === index) {
                  buttonClass += ' selected';
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={buttonClass}
                    disabled={isAnswered}
                  >
                    <div className="option-content">
                      <div className="option-letter">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span className="option-text">{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {showAnswer && (
              <div className="explanation-card">
                <h3 className="explanation-title">Explanation:</h3>
                <p className="explanation-text">{currentQuestion.explanation}</p>
                <div className="next-button-container">
                  <button onClick={nextQuestion} className="next-button">
                    {currentQuestionIndex === selectedQuestions.length - 1 ? 'View Results' : 'Next Question'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'result') {
    const percentage = (score / selectedQuestions.length) * 100;
    let resultMessage = '';
    let scoreClass = '';
    
    if (percentage >= 80) {
      resultMessage = 'Outstanding! You are a programming master!';
      scoreClass = 'score-excellent';
    } else if (percentage >= 60) {
      resultMessage = 'Great job! You have solid programming knowledge!';
      scoreClass = 'score-good';
    } else if (percentage >= 40) {
      resultMessage = 'Good effort! Keep studying to improve!';
      scoreClass = 'score-average';
    } else {
      resultMessage = 'Keep learning! Practice makes perfect!';
      scoreClass = 'score-poor';
    }

    return (
      <div className="results-container">
        <div className="background-overlay"></div>
        
        <div className="results-content">
          <div className="results-bg-1"></div>
          <div className="results-bg-2"></div>
          <div className="results-bg-3"></div>
          
          <div className="main-card">
            <div className="results-header">
              <Trophy className="results-trophy" />
              <h1 className="results-title">Challenge Complete!</h1>
            </div>
            
            <div className="score-display">
              <div className={`score-number ${scoreClass}`}>
                {score}/{selectedQuestions.length}
              </div>
              <div className={`score-percentage ${scoreClass}`}>
                {percentage.toFixed(0)}% Correct
              </div>
              <p className="score-message">{resultMessage}</p>
            </div>
            
            <div className="results-stats">
              <div className="result-stat-card correct">
                <div className="result-stat-number correct">{gameStats.correct}</div>
                <div className="result-stat-label">Correct Answers</div>
              </div>
              <div className="result-stat-card incorrect">
                <div className="result-stat-number incorrect">{gameStats.incorrect}</div>
                <div className="result-stat-label">Incorrect Answers</div>
              </div>
            </div>
            
            <div className="performance-badge">
              {percentage >= 80 && (
                <div className="badge expert">
                  <Trophy className="badge-icon" />
                  <span className="badge-text">Programming Expert</span>
                </div>
              )}
              {percentage >= 60 && percentage < 80 && (
                <div className="badge warrior">
                  <Cpu className="badge-icon" />
                  <span className="badge-text">Code Warrior</span>
                </div>
              )}
              {percentage >= 40 && percentage < 60 && (
                <div className="badge rising">
                  <Code className="badge-icon" />
                  <span className="badge-text">Rising Developer</span>
                </div>
              )}
              {percentage < 40 && (
                <div className="badge future">
                  <Database className="badge-icon" />
                  <span className="badge-text">Future Programmer</span>
                </div>
              )}
            </div>
            
            <div className="action-buttons">
              <button onClick={startGame} className="action-button primary">
                <RefreshCw className="action-button-icon" />
                <span>Try Again</span>
              </button>
              
              <button onClick={resetGame} className="action-button secondary">
                <Trophy className="action-button-icon" />
                <span>Main Menu</span>
              </button>
            </div>
            
            <div className="motivational-message">
              <p className="motivational-text">
                {percentage >= 80 
                  ? "You've mastered the fundamentals! Ready for advanced algorithms and system design?"
                  : percentage >= 60
                  ? "Great foundation! Focus on data structures and design patterns to level up!"
                  : percentage >= 40
                  ? "You're on the right track! Study more about algorithms and programming concepts!"
                  : "Every expert was once a beginner. Keep practicing and you'll improve!"
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default App;