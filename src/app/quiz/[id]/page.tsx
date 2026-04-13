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
    // setQuizFinished(false); // Fix: quizFinished is now properly initialized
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
      // Logic for quiz finished state would go here if we were showing it
      // Using a local state for demo purposes
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
  };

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
            <div className="flex justify-between items-center mb-8">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                問題 {currentQuestionIndex + 1} / {questions.length}
              </span>
              <span className="text-sm font-medium text-blue-600 bg-blue-50 py-1 px-3 rounded-full">
                目前得分：{score}
              </span>
            </div>

            {/* AI Analysis Button - More Prominent */}
            <div className="flex justify-center mb-8">
              <a
                href={`https://chatgpt.com/?q=${encodeURIComponent(`你是一名專業的補教名師，需要用初淺易懂的文字幫使用者解析以下問題，${currentQuestion.id}. ${currentQuestion.question} ${currentQuestion.options.join(' ')}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-lg font-bold text-emerald-700 hover:text-white transition-all duration-300 bg-emerald-50 hover:bg-emerald-600 py-4 px-8 rounded-2xl border-2 border-emerald-200 hover:border-emerald-600 shadow-sm hover:shadow-lg active:scale-95 group"
                title="使用 ChatGPT 解析此題"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 transition-transform group-hover:rotate-12">
                  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5153-4.9066 6.0462 6.0462 0 0 0-3.947-3.1278 6.0861 6.0861 0 0 0-5.434 1.0253 6.0183 6.0183 0 0 0-4.323.1915 6.0549 6.0549 0 0 0-3.1116 3.9573 6.0905 6.0905 0 0 0 1.028 5.4382 6.0213 6.0213 0 0 0 .5153 4.9066 6.0462 6.0462 0 0 0 3.947 3.1278 6.0857 6.0857 0 0 0 5.434-1.0253 6.0183 6.0183 0 0 0 4.323-.1915 6.0549 6.0549 0 0 0 3.1116-3.9573 6.0905 6.0905 0 0 0-1.028-5.4382Zm-2.7383 1.0065a.1303.1303 0 0 1-.0556.1313 2.698 2.698 0 0 1-2.2203.4753l-1.3287-.3673c-.1309-.0362-.2717.0006-.357.1017l-1.621 1.9326a.1331.1331 0 0 1-.2027 0l-1.621-1.9326a.4659.4659 0 0 0-.357-.1017l-1.3287.3673a2.698 2.698 0 0 1-2.2203-.4753.1303.1303 0 0 1-.0556-.1313V7.7051a.1303.1303 0 0 1 .0556-.1313 2.698 2.698 0 0 1 2.2203-.4753l1.3287.3673c.1309.0362.2717-.0006.357-.1017l1.621-1.9326a.1331.1331 0 0 1 .2027 0l1.621 1.9326a.4659.4659 0 0 0 .357.1017l1.3287-.3673a2.698 2.698 0 0 1 2.2203-.4753.1303.1303 0 0 1 .0556.1313v3.1225Zm-1.6614-4.2403a4.4855 4.4855 0 0 0-2.4135.4931l-.3471.1963a.1308.1308 0 0 1-.1332 0l-.7915-.4475a1.2606 1.2606 0 0 0-1.2597 0l-.7915.4475a.1308.1308 0 0 1-.1332 0l-.3471-.1963a4.4855 4.4855 0 0 0-2.4135-.4931.1333.1333 0 0 1-.1293-.1054 4.4483 4.4483 0 0 1 .9273-4.0324.1333.1333 0 0 1 .158-.0277l.7466.3833c.1259.0646.2757.0646.4016 0l2.3335-1.1983a.1341.1341 0 0 1 .1235 0l2.3335 1.1983c.1259.0646.2757.0646.4016 0l.7466-.3833a.1333.1333 0 0 1 .158.0277 4.4483 4.4483 0 0 1 .9273 4.0324.1333.1333 0 0 1-.1293.1054Z" fill="currentColor" className="group-hover:fill-white"/>
                </svg>
                <span>點我使用 AI 解析此題</span>
              </a>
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
