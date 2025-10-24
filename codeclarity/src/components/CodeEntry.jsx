import Header from './Header';
import CodeExplainForm from './CodeExplainForm';

const CodeEntry = () => {
  return (
    <div className='min-h-screen flex flex-col items-center justify-start p-6 bg-gradient-to-b from-slate-900 to-slate-800'>
        <Header/>
        <CodeExplainForm />
        
    </div>
  );
}

export default CodeEntry;
