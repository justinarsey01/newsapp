import ReportForm from './ReportForm';
export const metadata={title:'Report traffic or weather'};
export default function Page(){return <main style={{maxWidth:700}}><h1>Report traffic or weather</h1>
 <p className="mut">Tell us what you see on the road or in the sky. Sign in first so we can stop spam. Our team checks every report before posting it.</p><ReportForm/></main>}
