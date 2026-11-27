import Section1 from '../components/WorksCatalog/Section1';
import Section2 from '../components/WorksCatalog/Section2';

function WorksCatalog() {
    // fetch("https://soff-backend.onrender.com/api/v1/categories/ilmiy-ishlar")
    //     .then((responce) => responce.json())
    //     .then((result) => console.log(result))
    //     .catch((err) => console.log(err));



    return (
        <div className='bg-[#F5F6F7]'>
            <Section1 />
            <Section2 />
        </div>
    );
}

export default WorksCatalog;