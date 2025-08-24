export default function Hero(){return (
  <section className='container grid md:grid-cols-2 gap-8 items-center py-16'>
    <div>
      <h1 className='text-4xl md:text-5xl font-extrabold text-blue-900 leading-snug'>به آکادمی دیدگر خوش آمدید</h1>
      <p className='mt-3 text-lg text-gray-600'>یادگیری با کیفیت، آینده‌ای روشن — دوره‌های تخصصی برنامه‌نویسی، طراحی وب و هوش مصنوعی</p>
      <div className='mt-6 flex gap-3'>
        <a href='/courses' className='btn btn-primary'>مشاهده دوره‌ها</a>
        <a href='/contact' className='btn bg-white border border-blue-200 hover:bg-blue-50'>مشاوره رایگان</a>
      </div>
    </div>
    <div className='card'>
      <img src='/images/hero.jpg' alt='hero' className='rounded-xl w-full' />
    </div>
  </section>
);}