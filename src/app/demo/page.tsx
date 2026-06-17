'use client';

export default function DemoPage() {
  return (
    <div className='flex max-h-screen overflow-hidden bg-white'>
      {/* Sidebar - Chat History */}
      <div className='flex-[1.6] max-w-xs bg-slate-50 border-r border-slate-200 p-4 overflow-y-auto'>
        <div className='mb-4'>
          <h2 className='font-bold text-slate-800 mb-4'>Chats</h2>
          
          {/* Chat item - active */}
          <div className='p-3 rounded-lg bg-indigo-100 border-l-4 border-indigo-600 mb-2 cursor-pointer'>
            <p className='text-sm text-indigo-900 font-medium truncate'>
              Research Paper Q&A
            </p>
            <p className='text-xs text-indigo-700 mt-1'>Today at 2:30 PM</p>
          </div>

          {/* Chat item - inactive */}
          <div className='p-3 rounded-lg hover:bg-slate-100 mb-2 cursor-pointer'>
            <p className='text-sm text-slate-700 font-medium truncate'>
              Documentation Notes
            </p>
            <p className='text-xs text-slate-500 mt-1'>Yesterday</p>
          </div>

          <div className='p-3 rounded-lg hover:bg-slate-100 mb-2 cursor-pointer'>
            <p className='text-sm text-slate-700 font-medium truncate'>
              Project Specifications
            </p>
            <p className='text-xs text-slate-500 mt-1'>2 days ago</p>
          </div>
        </div>
      </div>

      {/* PDF Viewer - Center */}
      <div className='max-h-screen overflow-hidden flex-[5] bg-slate-100 flex flex-col'>
        {/* PDF Header */}
        <div className='bg-white border-b border-slate-200 p-4'>
          <div className='flex items-center justify-between'>
            <h3 className='font-semibold text-slate-800'>research_paper.pdf</h3>
            <button className='text-slate-500 hover:text-slate-700'>✕</button>
          </div>
        </div>

        {/* PDF Content Area */}
        <div className='flex-1 overflow-y-auto p-8 flex items-center justify-center'>
          <div className='bg-white rounded-lg shadow-sm p-12 max-w-2xl'>
            <div className='text-center text-slate-400 mb-6'>
              <div className='text-5xl mb-4'>📄</div>
              <p className='font-medium'>Page 1</p>
            </div>

            {/* Fake PDF content */}
            <div className='space-y-4 text-sm text-slate-700 font-serif'>
              <p className='font-bold text-lg text-slate-900'>
                Abstract: Deep Learning Applications in Natural Language Processing
              </p>
              <p>
                This paper explores the latest advancements in deep learning techniques for natural language processing. We present novel architectures...
              </p>
              <p>
                Our experimental results demonstrate significant improvements over baseline models on multiple benchmark datasets. The proposed approach achieves...
              </p>
              <p className='text-xs text-slate-500 mt-8'>
                [Lorem ipsum dolor sit amet, consectetur adipiscing elit...]
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Component - Right */}
      <div className='flex-[3] border-l border-slate-200 bg-indigo-50 flex flex-col'>
        {/* Chat Header */}
        <div className='sticky top-0 p-3 bg-indigo-200 border-b border-indigo-300'>
          <h3 className='font-bold text-indigo-900'>💬 Chat</h3>
          <p className='text-xs text-indigo-700'>Ask questions about the document</p>
        </div>

        {/* Messages Container */}
        <div className='flex-1 overflow-y-auto p-4 space-y-4'>
          {/* Assistant message */}
          <div className='flex justify-start'>
            <div className='bg-slate-300 text-slate-900 rounded-lg px-4 py-2 max-w-xs'>
              <p className='text-sm'>Hi! I've analyzed your PDF. What would you like to know?</p>
            </div>
          </div>

          {/* User message */}
          <div className='flex justify-end'>
            <div className='bg-indigo-600 text-white rounded-lg px-4 py-2 max-w-xs'>
              <p className='text-sm'>What are the main findings of this paper?</p>
            </div>
          </div>

          {/* Assistant message - long response */}
          <div className='flex justify-start'>
            <div className='bg-slate-300 text-slate-900 rounded-lg px-4 py-2 max-w-xs'>
              <p className='text-sm'>
                The paper presents three main findings:
                <br />
                1. Improved accuracy by 15%
                <br />
                2. Faster processing time
                <br />
                3. Better generalization
              </p>
            </div>
          </div>

          {/* User message */}
          <div className='flex justify-end'>
            <div className='bg-indigo-600 text-white rounded-lg px-4 py-2 max-w-xs'>
              <p className='text-sm'>How does it compare to previous work?</p>
            </div>
          </div>

          {/* Assistant message - typing indicator */}
          <div className='flex justify-start'>
            <div className='bg-slate-300 text-slate-900 rounded-lg px-4 py-3 max-w-xs'>
              <div className='flex space-x-2'>
                <div className='w-2 h-2 bg-slate-500 rounded-full animate-bounce'></div>
                <div className='w-2 h-2 bg-slate-500 rounded-full animate-bounce' style={{ animationDelay: '0.1s' }}></div>
                <div className='w-2 h-2 bg-slate-500 rounded-full animate-bounce' style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className='sticky bottom-0 bg-indigo-100 border-t border-indigo-300 p-3'>
          <div className='flex gap-2'>
            <input
              type='text'
              placeholder='Whisper your query...'
              className='flex-1 px-3 py-2 rounded-lg border border-indigo-300 text-sm focus:outline-none focus:border-indigo-600 shadow-sm'
              disabled
            />
            <button
              className='bg-indigo-700 hover:bg-indigo-800 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2'
              disabled
            >
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
