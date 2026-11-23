import { Section } from 'lucide-react';
import Section1 from '../components/WorksCatalog/Section1';
import Section2 from '../components/WorksCatalog/Section2';

function WorksCatalog(props) {
    return (
        <div className='bg-[#F5F6F7]'>
            <Section1/>
            <Section2/>
        </div>
    );
}

export default WorksCatalog;