import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

export default function Page(){const features=[
  {title:'دوره‌های پروژه‌محور',desc:'یادگیری با انجام پروژه‌های واقعی',img:'/images/feature1.jpg'},
  {title:'مسیرهای شغلی',desc:'از صفر تا استخدام در صنعت',img:'/images/feature2.jpg'},
  {title:'منتورینگ ۱:۱',desc:'پشتیبانی اختصاصی برای هر هنرجو',img:'/images/feature3.jpg'}];
  return (<>
    <NavBar/>
    <Hero/>
    <section className='container py-10'>
      <h2 className='text-2xl font-extrabold text-blue-900 mb-6'>چرا آکادمی دیدگر؟</h2>
      <div className='grid md:grid-cols-3 gap-6'>
        {features.map((f,i)=>(<div key={i} className='card'><img src={f.img} alt={f.title} className='rounded-xl mb-3' /><div className='font-bold'>{f.title}</div><div className='text-sm text-gray-600 mt-1'>{f.desc}</div></div>))}
      </div>
    </section>
    <section className='container py-10'><div className='bg-gradient-to-l from-blue-50 to-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6'><div><h3 className='text-xl font-bold text-blue-900'>با دوره‌های ما شروع کن</h3><p className='text-gray-600 mt-1'>مسیرت رو پیدا کن و قدم اول رو امروز بردار</p></div><a href='/courses' className='btn btn-primary'>مشاهده دوره‌ها</a></div></section>
    <Footer/></>);}