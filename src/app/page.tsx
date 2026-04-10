import Link from 'next/link';

export default function Home() {
  const quizzes = [
    {
      id: 'junior_sample',
      title: 'iPAS AI 應用規劃師 初級 - 考試樣題 (114年9月版)',
      description: '包含初級能力鑑定的綜合樣題。',
    },
    {
      id: 'junior_114_4_genai',
      title: 'iPAS AI 應用規劃師 初級 - 114年第四梯次：生成式 AI 應用與規劃',
      description: '114年第四梯次當次試題：生成式 AI 應用與規劃。',
    },
    {
      id: 'senior_sample',
      title: 'iPAS AI 應用規劃師 中級 - 考試樣題 (114年9月版)',
      description: '包含中級能力鑑定的綜合樣題。',
    },
    {
      id: 'senior_114_2_tech',
      title: 'iPAS AI 應用規劃師 中級 - 114年第二梯次：人工智慧技術應用與規劃',
      description: '114年第二梯次當次試題：第一科 人工智慧技術應用與規劃。',
    },
    {
      id: 'senior_114_2_bigdata',
      title: 'iPAS AI 應用規劃師 中級 - 114年第二梯次：大數據處理分析與應用',
      description: '114年第二梯次當次試題：第二科 大數據處理分析與應用。',
    },
    {
      id: 'senior_114_2_ml',
      title: 'iPAS AI 應用規劃師 中級 - 114年第二梯次：機器學習技術與應用',
      description: '114年第二梯次當次試題：第三科 機器學習技術與應用。',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">iPAS AI 應用規劃師<br/>測驗練習平台</h1>
          <p className="text-lg text-gray-600">請選擇您想要練習的測驗項目</p>
        </div>

        <div className="grid gap-6 md:grid-cols-1">
          {quizzes.map((quiz) => (
            <Link key={quiz.id} href={`/quiz/${quiz.id}`} className="block group">
              <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 transition-all duration-200 hover:shadow-xl hover:border-blue-300">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                    {quiz.title}
                  </h2>
                  <svg className="w-6 h-6 text-gray-400 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </div>
                <p className="text-gray-600 text-lg">
                  {quiz.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}