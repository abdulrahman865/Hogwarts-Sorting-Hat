import React, { useState, useEffect } from 'react';
import { Sparkles, Moon, Star, Flame, Crown } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: "You stumble upon a mysterious locked door in a forgotten corridor. What do you do?",
    options: [
      { text: "Try every spell you know to unlock it - adventure awaits!", house: "gryffindor", trait: "brave" },
      { text: "Carefully study the lock's mechanism and solve it methodically", house: "ravenclaw", trait: "clever" },
      { text: "Leave it be - some secrets are meant to stay hidden", house: "hufflepuff", trait: "just" },
      { text: "Find out who locked it and why - knowledge is power", house: "slytherin", trait: "cunning" }
    ]
  },
  {
    id: 2,
    question: "A fellow student is being bullied. How do you respond?",
    options: [
      { text: "Stand up to the bully immediately, consequences be damned", house: "gryffindor", trait: "brave" },
      { text: "Outsmart the bully with clever words and wit", house: "ravenclaw", trait: "clever" },
      { text: "Comfort the victim and report it through proper channels", house: "hufflepuff", trait: "just" },
      { text: "Gather information to use against the bully later", house: "slytherin", trait: "cunning" }
    ]
  },
  {
    id: 3,
    question: "You discover a powerful spell that's forbidden. What intrigues you most?",
    options: [
      { text: "The thrill of mastering something dangerous", house: "gryffindor", trait: "brave" },
      { text: "Understanding why it works and its theoretical limits", house: "ravenclaw", trait: "clever" },
      { text: "Why it's forbidden and who might be harmed by it", house: "hufflepuff", trait: "just" },
      { text: "What advantages it could give you if used wisely", house: "slytherin", trait: "cunning" }
    ]
  },
  {
    id: 4,
    question: "The Triwizard Cup appears before you. Your first thought?",
    options: [
      { text: "This is my chance to prove myself!", house: "gryffindor", trait: "brave" },
      { text: "What fascinating magic must be involved in this tournament?", house: "ravenclaw", trait: "clever" },
      { text: "I hope whoever competes does so honorably", house: "hufflepuff", trait: "just" },
      { text: "How can I ensure victory if I enter?", house: "slytherin", trait: "cunning" }
    ]
  },
  {
    id: 5,
    question: "You find a time-turner. What do you use it for?",
    options: [
      { text: "Prevent a disaster you witnessed", house: "gryffindor", trait: "brave" },
      { text: "Attend multiple classes to learn everything possible", house: "ravenclaw", trait: "clever" },
      { text: "Help someone who needed you but you couldn't be there", house: "hufflepuff", trait: "just" },
      { text: "Gather information about future events", house: "slytherin", trait: "cunning" }
    ]
  },
  {
    id: 6,
    question: "What would you see in the Mirror of Erised?",
    options: [
      { text: "Myself as a legendary hero, celebrated for great deeds", house: "gryffindor", trait: "brave" },
      { text: "Myself having discovered something that changes the world", house: "ravenclaw", trait: "clever" },
      { text: "All my loved ones happy and together", house: "hufflepuff", trait: "just" },
      { text: "Myself in a position of great power and influence", house: "slytherin", trait: "cunning" }
    ]
  },
  {
    id: 7,
    question: "A potion goes catastrophically wrong in class. Your instinct?",
    options: [
      { text: "Dive in to help whoever is in danger", house: "gryffindor", trait: "brave" },
      { text: "Quickly analyze what went wrong and find a counter-spell", house: "ravenclaw", trait: "clever" },
      { text: "Make sure everyone gets out safely and help clean up", house: "hufflepuff", trait: "just" },
      { text: "Step back and observe - learn from others' mistakes", house: "slytherin", trait: "cunning" }
    ]
  },
  {
    id: 8,
    question: "Which magical creature fascinates you most?",
    options: [
      { text: "A dragon - powerful, fierce, and untameable", house: "gryffindor", trait: "brave" },
      { text: "A sphinx - guardian of ancient riddles and wisdom", house: "ravenclaw", trait: "clever" },
      { text: "A phoenix - loyal, healing, and endlessly hopeful", house: "hufflepuff", trait: "just" },
      { text: "A basilisk - cunning, powerful, and misunderstood", house: "slytherin", trait: "cunning" }
    ]
  }
];

const houses = {
  gryffindor: {
    name: "Gryffindor",
    colors: { primary: "#740001", secondary: "#D3A625", accent: "#FFC500" },
    traits: "Courage, Bravery, Nerve, Chivalry",
    founder: "Godric Gryffindor",
    description: "Where dwell the brave at heart. Their daring, nerve, and chivalry set Gryffindors apart.",
    mascot: "Lion",
    element: "Fire"
  },
  slytherin: {
    name: "Slytherin",
    colors: { primary: "#1A472A", secondary: "#5D5D5D", accent: "#AAAAAA" },
    traits: "Ambition, Cunning, Leadership, Resourcefulness",
    founder: "Salazar Slytherin",
    description: "Those cunning folk use any means to achieve their ends. You'll make your real friends here.",
    mascot: "Serpent",
    element: "Water"
  },
  ravenclaw: {
    name: "Ravenclaw",
    colors: { primary: "#0E1A40", secondary: "#946B2D", accent: "#5D87C7" },
    traits: "Intelligence, Wisdom, Creativity, Wit",
    founder: "Rowena Ravenclaw",
    description: "Where those of wit and learning will always find their kind. Ravenclaws prize intelligence above all.",
    mascot: "Eagle",
    element: "Air"
  },
  hufflepuff: {
    name: "Hufflepuff",
    colors: { primary: "#FFD800", secondary: "#000000", accent: "#60605C" },
    traits: "Loyalty, Patience, Hard Work, Fair Play",
    founder: "Helga Hufflepuff",
    description: "Where they are just and loyal. Those patient Hufflepuffs are true and unafraid of toil.",
    mascot: "Badger",
    element: "Earth"
  }
};

export default function SortingHat() {
  const [stage, setStage] = useState('intro'); // intro, quiz, sorting, result
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [sortedHouse, setSortedHouse] = useState(null);
  const [particles, setParticles] = useState([]);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10
    }));
    setParticles(newParticles);
  }, []);

  const startQuiz = () => {
    setAnimating(true);
    setTimeout(() => {
      setStage('quiz');
      setAnimating(false);
    }, 800);
  };

  const selectAnswer = (option) => {
    setAnimating(true);
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setAnimating(false);
      } else {
        setStage('sorting');
        setTimeout(() => {
          calculateHouse(newAnswers);
        }, 3000);
      }
    }, 600);
  };

  const calculateHouse = (finalAnswers) => {
    const houseCounts = {};
    finalAnswers.forEach(answer => {
      houseCounts[answer.house] = (houseCounts[answer.house] || 0) + 1;
    });
    
    const sortedHouses = Object.entries(houseCounts).sort((a, b) => b[1] - a[1]);
    const winningHouse = sortedHouses[0][0];
    
    setSortedHouse(winningHouse);
    setTimeout(() => {
      setStage('result');
    }, 2000);
  };

  const reset = () => {
    setStage('intro');
    setCurrentQuestion(0);
    setAnswers([]);
    setSortedHouse(null);
  };

  const houseData = sortedHouse ? houses[sortedHouse] : null;

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-gray-900 via-purple-900 to-black">
      {/* Magical particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-yellow-200 rounded-full opacity-60"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animation: `float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
              boxShadow: '0 0 4px 1px rgba(255, 215, 0, 0.5)'
            }}
          />
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-30px) translateX(10px); }
          66% { transform: translateY(-15px) translateX(-10px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { filter: drop-shadow(0 0 8px currentColor); }
          50% { filter: drop-shadow(0 0 20px currentColor); }
        }
        
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-scaleIn {
          animation: scaleIn 0.6s ease-out forwards;
        }
        
        .text-shadow-glow {
          text-shadow: 0 0 20px currentColor, 0 0 40px currentColor;
        }
        
        .border-glow {
          box-shadow: 0 0 20px rgba(255, 215, 0, 0.3), inset 0 0 20px rgba(255, 215, 0, 0.1);
        }
        
        .bg-parchment {
          background: linear-gradient(135deg, rgba(255, 248, 220, 0.05) 0%, rgba(139, 90, 43, 0.05) 100%);
          backdrop-filter: blur(10px);
        }
        
        .question-option {
          transition: all 0.3s ease;
        }
        
        .question-option:hover {
          transform: translateX(10px) scale(1.02);
          box-shadow: 0 8px 30px rgba(255, 215, 0, 0.4);
        }
      `}</style>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        {stage === 'intro' && (
          <div className={`max-w-2xl w-full text-center ${animating ? 'opacity-0' : 'animate-fadeInUp'}`}>
            <div className="mb-8">
              <div className="inline-block relative">
                <h1 className="text-7xl font-bold mb-4 text-yellow-400 text-shadow-glow" style={{ fontFamily: 'Cinzel, serif' }}>
                  The Sorting Hat
                </h1>
                <div className="absolute -top-8 -right-8 text-yellow-300 animate-pulse">
                  <Star className="w-12 h-12" fill="currentColor" />
                </div>
                <div className="absolute -bottom-4 -left-8 text-yellow-300 opacity-70">
                  <Sparkles className="w-10 h-10" />
                </div>
              </div>
            </div>
            
            <div className="bg-parchment border-2 border-yellow-600 border-glow rounded-lg p-8 mb-8">
              <p className="text-2xl text-yellow-100 mb-6 leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic' }}>
                "Oh you may not think I'm pretty,<br />
                But don't judge on what you see,<br />
                I'll eat myself if you can find<br />
                A smarter hat than me."
              </p>
              
              <p className="text-lg text-gray-300 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Welcome, young witch or wizard. The Sorting Hat has been waiting for you.
                Through a series of questions, we shall determine where you truly belong.
              </p>
              
              <p className="text-md text-gray-400" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Answer honestly, for the hat can see into your very soul...
              </p>
            </div>
            
            <button
              onClick={startQuiz}
              className="group relative px-12 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 text-gray-900 text-xl font-bold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 border-2 border-yellow-400"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              <span className="relative z-10">Begin the Sorting</span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            <div className="mt-12 flex justify-center gap-8 text-gray-400">
              {Object.entries(houses).map(([key, house]) => (
                <div key={key} className="flex flex-col items-center opacity-50 hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full mb-2" style={{ background: house.colors.primary, border: `2px solid ${house.colors.accent}` }} />
                  <span className="text-xs" style={{ fontFamily: 'Cinzel, serif' }}>{house.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {stage === 'quiz' && (
          <div className={`max-w-3xl w-full ${animating ? 'opacity-0 scale-95' : 'animate-scaleIn'}`}>
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-yellow-400 text-sm" style={{ fontFamily: 'Cinzel, serif' }}>
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <div className="flex gap-1">
                  {questions.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-8 h-1 rounded ${idx <= currentQuestion ? 'bg-yellow-400' : 'bg-gray-700'} transition-all duration-300`}
                    />
                  ))}
                </div>
              </div>
              
              <h2 className="text-3xl font-bold text-yellow-100 mb-8 leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                {questions[currentQuestion].question}
              </h2>
            </div>
            
            <div className="space-y-4">
              {questions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => selectAnswer(option)}
                  className="question-option w-full text-left p-6 bg-parchment border-2 border-yellow-700 rounded-lg hover:border-yellow-400"
                  style={{ 
                    animationDelay: `${idx * 0.1}s`,
                    opacity: 0,
                    animation: 'fadeInUp 0.5s ease-out forwards'
                  }}
                >
                  <p className="text-lg text-gray-200" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                    {option.text}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {stage === 'sorting' && (
          <div className="text-center animate-fadeInUp">
            <div className="relative inline-block mb-8">
              <div className="text-8xl animate-pulse" style={{ animation: 'pulse-glow 2s ease-in-out infinite' }}>
                🎩
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 border-4 border-yellow-400 rounded-full opacity-30" style={{ animation: 'spin-slow 3s linear infinite' }} />
              </div>
            </div>
            
            <h2 className="text-4xl font-bold text-yellow-400 mb-4 text-shadow-glow" style={{ fontFamily: 'Cinzel, serif' }}>
              Hmm... Difficult, Very Difficult...
            </h2>
            <p className="text-xl text-gray-300" style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic' }}>
              The hat is deliberating...
            </p>
            
            <div className="mt-8 flex justify-center gap-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-3 h-3 bg-yellow-400 rounded-full"
                  style={{
                    animation: 'pulse 1.5s ease-in-out infinite',
                    animationDelay: `${i * 0.2}s`
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {stage === 'result' && houseData && (
          <div className="max-w-3xl w-full animate-scaleIn">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold mb-6 text-shadow-glow" 
                  style={{ 
                    fontFamily: 'Cinzel, serif',
                    color: houseData.colors.accent
                  }}>
                {houseData.name.toUpperCase()}!
              </h2>
              
              <div className="inline-block p-8 rounded-full mb-6" 
                   style={{ 
                     background: houseData.colors.primary,
                     border: `4px solid ${houseData.colors.accent}`,
                     boxShadow: `0 0 40px ${houseData.colors.accent}80`
                   }}>
                <div className="text-6xl">
                  {sortedHouse === 'gryffindor' && '🦁'}
                  {sortedHouse === 'slytherin' && '🐍'}
                  {sortedHouse === 'ravenclaw' && '🦅'}
                  {sortedHouse === 'hufflepuff' && '🦡'}
                </div>
              </div>
            </div>
            
            <div className="bg-parchment border-2 rounded-lg p-8 mb-8" 
                 style={{ borderColor: houseData.colors.accent }}>
              <p className="text-2xl text-center mb-6 leading-relaxed" 
                 style={{ 
                   fontFamily: 'Cormorant Garamond, serif',
                   fontStyle: 'italic',
                   color: houseData.colors.accent
                 }}>
                "{houseData.description}"
              </p>
              
              <div className="grid grid-cols-2 gap-6 text-gray-200">
                <div>
                  <p className="text-sm text-gray-400 mb-1" style={{ fontFamily: 'Cinzel, serif' }}>House Traits</p>
                  <p className="text-lg" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{houseData.traits}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1" style={{ fontFamily: 'Cinzel, serif' }}>Founder</p>
                  <p className="text-lg" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{houseData.founder}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1" style={{ fontFamily: 'Cinzel, serif' }}>House Mascot</p>
                  <p className="text-lg" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{houseData.mascot}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1" style={{ fontFamily: 'Cinzel, serif' }}>Element</p>
                  <p className="text-lg" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{houseData.element}</p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <button
                onClick={reset}
                className="px-10 py-3 bg-gradient-to-r text-white text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105 border-2"
                style={{ 
                  fontFamily: 'Cinzel, serif',
                  background: `linear-gradient(135deg, ${houseData.colors.primary} 0%, ${houseData.colors.secondary} 100%)`,
                  borderColor: houseData.colors.accent
                }}
              >
                Sort Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
