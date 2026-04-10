'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import junior_sample from '../../../data/junior_sample.json';
import senior_sample from '../../../data/senior_sample.json';
import junior_114_4_genai from '../../../data/junior_114_4_genai.json';
import senior_114_2_tech from '../../../data/senior_114_2_tech.json';
import senior_114_2_bigdata from '../../../data/senior_114_2_bigdata.json';
import senior_114_2_ml from '../../../data/senior_114_2_ml.json';

type Question = {
  id: number;
  question: string;
  options: string[];
  answer: string;
};

const quizDataMap: Record<string, Question[]> = {
  'junior_sample': junior_sample as Question[],
  'senior_sample': senior_sample as Question[],
  'junior_114_4_genai': junior_114_4_genai as Question[],
  'senior_114_2_tech': senior_114_2_tech as Question[],
  'senior_114_2_bigdata': senior_114_2_bigdata as Question[],
  'senior_114_2_ml': senior_114_2_ml as Question[],
};

const quizTitles: Record<string, string> = {
  'junior_sample': 'iPAS AI 應用規劃師 初級 - 考試樣題 (114年9月版)',
  'senior_sample': 'iPAS AI 應用規劃師 中級 - 考試樣題 (114年9月版)',
  'junior_114_4_genai': 'iPAS AI 應用規劃師 初級 - 114年第四梯次：生成式 AI 應用與規劃',
  'senior_114_2_tech': 'iPAS AI 應用規劃師 中級 - 114年第二梯次：人工智慧技術應用與規劃',
  'senior_114_2_bigdata': 'iPAS AI 應用規劃師 中級 - 114年第二梯次：大數據處理分析與應用',
  'senior_114_2_ml': 'iPAS AI 應用規劃師 中級 - 114年第二梯次：機器學習技術與應用',
};

export default function QuizPage() {
  const params = useParams();
  const quizId = params.id as string;
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const questions = quizDataMap[quizId];
  const title = quizTitles[quizId];

  // Reset state if quizId changes
  useEffect(() => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
    setQuizFinished(false);
  }, [quizId]);

  if (!questions) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold text-gray-800">找不到此測驗</h1>
        <Link href="/" className="mt-4 text-blue-600 hover:underline">返回首頁</Link>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionClick = (optionIndex: number, optionLetter: string) => {
    if (selectedOption !== null) return; // Prevent multiple clicks

    setSelectedOption(optionLetter);
    const correct = optionLetter === currentQuestion.answer;
    setIsCorrect(correct);
    if (correct) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">測驗結束！</h1>
          <p className="text-xl text-gray-600 mb-6">
            您的總分是：<span className="font-bold text-blue-600">{score}</span> / {questions.length}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-8">
            <div
              className="bg-blue-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${(score / questions.length) * 100}%` }}
            ></div>
          </div>
          <div className="space-y-3">
            <button
              onClick={resetQuiz}
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              重新測驗
            </button>
            <Link
              href="/"
              className="block w-full py-3 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition-colors"
            >
              返回首頁
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full">
        <div className="mb-4">
          <Link href="/" className="text-blue-600 hover:underline flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            返回首頁
          </Link>
        </div>
        <div className="mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">{title}</h1>
          <p className="text-gray-500">測驗練習</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 sm:p-10">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                問題 {currentQuestionIndex + 1} / {questions.length}
              </span>
              <span className="text-sm font-medium text-blue-600 bg-blue-50 py-1 px-3 rounded-full">
                目前得分：{score}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-8 leading-snug">
              {currentQuestion.id}. {currentQuestion.question}
            </h2>

            <div className="space-y-4">
              {currentQuestion.options.map((option, index) => {
                const optionLetter = option.substring(0, 1);
                const isSelected = selectedOption === optionLetter;
                const isCorrectOption = optionLetter === currentQuestion.answer;
                
                let optionClasses = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 focus:outline-none ";
                
                if (selectedOption === null) {
                  optionClasses += "border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700";
                } else {
                  if (isCorrectOption) {
                    optionClasses += "border-green-500 bg-green-50 text-green-800";
                  } else if (isSelected && !isCorrect) {
                    optionClasses += "border-red-500 bg-red-50 text-red-800";
                  } else {
                    optionClasses += "border-gray-200 opacity-50 text-gray-500";
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(index, optionLetter)}
                    disabled={selectedOption !== null}
                    className={optionClasses}
                  >
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mt-0.5">
                        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-sm font-medium border ${
                          selectedOption === null 
                            ? 'border-gray-300 text-gray-500' 
                            : isCorrectOption 
                              ? 'border-green-500 bg-green-500 text-white' 
                              : isSelected && !isCorrect 
                                ? 'border-red-500 bg-red-500 text-white' 
                                : 'border-gray-300 text-gray-400'
                        }`}>
                          {optionLetter}
                        </span>
                      </div>
                      <div className="ml-3 text-base">
                        {option.substring(3)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className={`flex items-center ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                  {isCorrect ? (
                    <>
                      <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      <span className="font-semibold text-lg">答對了！</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      <span className="font-semibold text-lg">答錯了。正確答案是 {currentQuestion.answer}</span>
                    </>
                  )}
                </div>
                
                <button
                  onClick={handleNextQuestion}
                  className="w-full sm:w-auto px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-lg transition-colors flex justify-center items-center"
                >
                  {currentQuestionIndex < questions.length - 1 ? '下一題' : '查看成績'}
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}