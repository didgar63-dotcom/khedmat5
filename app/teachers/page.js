import NavBar from '../../components/NavBar';import Footer from '../../components/Footer';

const teachers=[{name:'استاد الف',role:'هوش مصنوعی',img:'/images/teacher1.jpg'},{name:'استاد ب',role:'برنامه‌نویسی وب',img:'/images/teacher2.jpg'},{name:'استاد ج',role:'طراحی تجربه کاربری',img:'/images/teacher3.jpg'}];

export default function Teachers(){ return (<><NavBar/><main className='container py-10'><h1 className='text-2xl font-extrabold text-blue-900 mb-6'>اساتید آکادمی</h1><div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>{teachers.map((t,i)=>(<div key={i} className='card text-center'><img src={t.img} alt={t.name} className='rounded-xl mb-3'/><div className='font-bold'>{t.name}</div><div className='text-sm text-gray-600 mt-1'>{t.role}</div></div>))}</div></main><Footer/></>); }