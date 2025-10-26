import '../assets/App.css';
import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import Loader from './Loader';
import { sendToBitrix } from './bitrixService';



function App() {
  const [bookingForm, setBookingForm] = useState({ name: '', phone: '' });
  const [fixPriceForm, setFixPriceForm] = useState({ name: '', phone: '', email: '', comment: '' });
  const [managerForm, setManagerForm] = useState({ name: '', phone: '' });
  const [requestForm, setRequestForm] = useState({ name: '', phone: '', planning: '' });


  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await sendToBitrix(bookingForm, 'booking');
      if (result.result) {
        handleCloseModal();
        alert('Ваша заявка успешно отправлена!');
        setBookingForm({ name: '', phone: '' }); ы
      } else {
        alert('Произошла ошибка при отправке формы');
      }
    } catch (error) {
      console.error('Submit error:', error);
      alert('Произошла ошибка при отправке формы: ' + error.message);
    }
  };
  const handleFixPriceSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await sendToBitrix(fixPriceForm, 'fix-price');
      if (result.result) {
        handleCloseModal();
        alert('Ваша заявка успешно отправлена!');
        setBookingForm({ name: '', phone: '', email: '', comment:'' }); 
      } else {
        alert('Произошла ошибка при отправке формы');
      }
    } catch (error) {
      console.error('Submit error:', error);
      alert('Произошла ошибка при отправке формы: ' + error.message);
    }
  };

  const handleManagerSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendToBitrix(managerForm, 'manager');
      alert('Ваша заявка успешно отправлена!');
      setManagerForm({ name: '', phone: '' });
    } catch (error) {
      alert('Произошла ошибка при отправке формы');
    }
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendToBitrix(requestForm, 'request');
      alert('Ваша заявка успешно отправлена!');
      setRequestForm({ name: '', phone: '', planning: '' });
    } catch (error) {
      alert('Произошла ошибка при отправке формы');
    }
  };

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFixPriceChange = (e) => {
    const { name, value } = e.target;
    setFixPriceForm(prev => ({ ...prev, [name]: value }));
  };

  const handleManagerChange = (e) => {
    const { name, value } = e.target;
    setManagerForm(prev => ({ ...prev, [name]: value }));
  };

  const handleRequestChange = (e) => {
    const { name, value } = e.target;
    setRequestForm(prev => ({ ...prev, [name]: value }));
  };

  const [activeSlide, setActiveSlide] = useState('studio');
  const [investmentAmount, setInvestmentAmount] = useState(792000);
  const [apartmentType, setApartmentType] = useState('0.2');
  const validatePhone = (phone) => {
    return phone.replace(/\D/g, '').length >= 10;
  };

  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const calculateIncome = () => {
    return Math.round(investmentAmount * parseFloat(apartmentType));
  };
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 3000);
  }, []);

  const [activeAccordion, setActiveAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const [openModal, setOpenModal] = useState(null);

  const handleOpenModal = (modalName) => {
    setOpenModal(modalName);
  };

  const handleCloseModal = () => {
    setOpenModal(null);
  };
  const slideOrder = ['studio', '1-bedroom'];
  const currentIndex = slideOrder.indexOf(activeSlide);
  const handlePrevSlide = () => {
  const prevIndex = (currentIndex - 1 + slideOrder.length) % slideOrder.length;
    setActiveSlide(slideOrder[prevIndex]);
  };

  const handleNextSlide = () => {
    const nextIndex = (currentIndex + 1) % slideOrder.length;
    setActiveSlide(slideOrder[nextIndex]);
  };
  const planningData = {
    studio: {
      title: "СТУДИЯ",
      price: "90 000 БАТ",
      area: "35м²",
      image: "/images/planning-photo-z.jpg",
      planImage: "/images/studio-C.svg",
      planName: "Студия C"
    },
    '1-bedroom': {
      title: "1 СПАЛЬНЯ",
      price: "120 000 БАТ",
      area: "50м²",
      image: "/images/planning-photo-z.jpg",
      planImage: "/images/studio-C.svg",
      planName: "1 спальня A"
    }
  };

  const currentData = planningData[activeSlide];


  if (loading) {
    return <Loader />;
  }

  return (
    <div className="App">
      <div className="main-view">
        <div className="container">
          
          <header className="header">
            <div className="header__navigation">
              <div className="header__top">
                <div className="header__logo">
                  <img src='/images/logo.svg' className="header__logo-img" alt='NEXT'/>
                </div>
                
                <nav className="header__large-desktop-nav">
                  <a href='#home' className="header__large-desktop-nav-link">О проекте</a>
                  <a href='#planning' className="header__large-desktop-nav-link">Планировки</a>
                  <a href='#calculator' className="header__large-desktop-nav-link">Доходность</a>
                  <a href='#about' className="header__large-desktop-nav-link">Район</a>
                  <a href='#contacts' className="header__large-desktop-nav-link">Контакты</a>
                </nav>
                
                <div className="header__right">
                  <a href='#' target='blank' className='header__messenger header__messenger-tg'>
                    <img src='/images/icon-telegramm.png' alt='telegramm phuket' />
                  </a>
                  <a href='#' target='blank' className='header__messenger header__messenger-tg'>
                    <img src='/images/icon-whatsapp.png' alt='whatsapp phuket' />
                  </a>
                  <div className="header__button">
                    <button>Получить подборку квартир</button>
                  </div>
                  <div className="header__mobile-menu-icon" onClick={toggleMenu}>
                    <img src='/images/icon-burger.svg' className="header__mobile-menu-icon-img"/>
                  </div>
                  
                  
                  <div className={`header__dropdown ${isDropdownOpen ? 'is-open' : ''}`}>
                    <button className="header__dropdown-button" onClick={toggleDropdown}>
                      <img src='/images/icon-burger.svg' className="header__mobile-menu-icon-img"/>
                    </button>
                    <div className="header__dropdown-content">
                      <nav className="header__dropdown-nav">
                        <a  onClick={toggleDropdown} href="#home" className="header__dropdown-nav-link">О проекте</a>
                        <a  onClick={toggleDropdown} href="#planning" className="header__dropdown-nav-link">Планировки</a>
                        <a  onClick={toggleDropdown} href="#calculator" className="header__dropdown-nav-link">Доходность</a>
                        <a  onClick={toggleDropdown} href="#about" className="header__dropdown-nav-link">Район</a>
                        <a  onClick={toggleDropdown} href="#contacts" className="header__dropdown-nav-link">Контакты</a>
                      </nav>
                    </div>
                  </div>
                </div>
              </div>
              
              <nav className="header__desktop-nav">
                <a href="#home" className="header__desktop-nav-link">О проекте</a>
                <a href="#planning" className="header__desktop-nav-link">Планировки</a>
                <a href="#calculator" className="header__desktop-nav-link">Доходность</a>
                <a href="#about" className="header__desktop-nav-link">Район</a>
                <a href="#contacts" className="header__desktop-nav-link">Контакты</a>
              </nav>
              
              <div className={`header__mobile-menu ${isMenuOpen ? 'is-open' : ''}`}>
                <div className="header__mobile-menu-overlay"></div>
                <div className="header__mobile-menu-content">
                  <button onClick={toggleMenu} className="header__mobile-menu-close"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6L18 18" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>
                  <nav className="header__mobile-nav">
                    <a onClick={toggleMenu} href="#home" className="header__mobile-nav-link">О проекте</a>
                    <a onClick={toggleMenu} href="#planning" className="header__mobile-nav-link">Планировки</a>
                    <a onClick={toggleMenu} href="#calculator" className="header__mobile-nav-link">Доходность</a>
                    <a onClick={toggleMenu} href="#about" className="header__mobile-nav-link">О Районе</a>
                    <a onClick={toggleMenu} href="#contacts" className="header__mobile-nav-link">Контакты</a>
                  </nav>
                </div>
              </div>
            </div>
            
            <div className="header__content">
              <div className="header__content-title">
                <h1>Next LAND <br /> Condominium</h1>
              </div>
              <div className="header__content-description">
                <p>Премиальные квартиры с видом на море, горы или тропики. <br /> Рассрочка без % до 2028 года</p>
                <div className="header__buttons header__buttons-tablet">
                  <a href='#planning' className="header__button-thin">Каталог планировок</a>
                  <a href='#calculator' className="header__button-fill">Рассчитать доходность</a>
                </div>
              </div>
            </div>
            
            <div className="header__buttons header__buttons-mobile">
              <a href='#planning' className="header__button-thin">Каталог планировок</a>
              <a href='#calculator' className="header__button-fill">Рассчитать доходность</a>
            </div>
            
            <div className="header__cards-wrapper">
              <ul className="header__cards-list">
                <li className="header__cards-list__item">
                  <span className="header__cards-list__item-title">квартиры</span>
                  <span className="header__cards-list__item-description">от 35 м²</span>
                </li>
                <li className="header__cards-list__item">
                  <span className="header__cards-list__item-title">цена пресейла</span>
                  <span className="header__cards-list__item-description">от 3.1M БАТ</span>
                </li>
                <li className="header__cards-list__item">
                  <span className="header__cards-list__item-title">Сдача</span>
                  <span className="header__cards-list__item-description">2028 год</span>
                </li>
              </ul>
              <div className="header__cards-deadline">
                <span className="header__cards-deadline-title">До окончания цены пресейла осталось</span>
                <span className="header__cards-deadline-time">12 дней</span>
              </div>
            </div>
          </header>

          
          <section id="home" className="home">
            <div className="home__title-wrapper">
              <h2 className="home__title">Ваш стильный дом и стабильный доход на Пхукете</h2>
            </div>
            
            <div className="home__desc">
              <img src="/images/home-desc-1.jpg" alt="Home desc" className="home__desc-img" loading="lazy"  width="1920" height="600"/>
              <ul className="home__list">
                <li className="home__list-item">
                  <span className="home__list-item-title">89 000 БАТ</span>
                  <span className="home__list-item-description">низкая стартовая <br /> цена за м²</span>
                </li>
                <li className="home__list-item">
                  <span className="home__list-item-title">Доход 6-12% в год</span>
                  <span className="home__list-item-description">договор на 3 года, управляющая компания 80/20</span>
                </li>
              </ul>
              
              <img src="/images/home-desc-2.jpg" alt="Home desc" className="home__desc2" loading="lazy" width="1920" height="500" />
              
              <div className="home__desc-view">
                <span className="home__desc-view__title">Виды на море, горы и тропики</span>
                <span className="home__desc-view__description">уникальный дизайн здания в форме «Х»</span>
              </div>
              
              <img src="/images/home-desc-3.jpg" alt="Home desc" className="home__desc3" loading="lazy"  width="1920" height="550" />
              <ul className="home__infrastruct">
                <li className="home__infrastruct-item">
                  <span className="home__infrastruct-item-title">all-in-one Инфраструктура</span>
                  <span className="home__infrastruct-item-description">фитнес, кинотеатр под открытым небом, детский клуб, коворкинг</span>
                </li>
                <li className="home__infrastruct-item">
                  <span className="home__infrastruct-item-title">7 минут до пляжа Най Харн</span>
                  <span className="home__infrastruct-item-description">спокойный район <br /> без толп туристов</span>
                </li>
              </ul>
            </div>
          </section>
          <section className="features">
            <div className="features__start">
              <div className="features__start-card">
                <h2 className="features__start-card__title">700м² водных поверхностей</h2>
              </div>
            </div>
            
            <div className="features__slider">
              <div className="features__desktop-grid">
                <div className="features__desktop-item">
                  <div className="features__list-item__inner-list__item">
                    <img src='/images/icon-home.svg' alt='система «умный дом»' />
                    <span>система «умный дом»</span>
                  </div>
                  <div className="features__list-item__inner-list__item">
                    <img src='/images/icon-furniture.svg' alt='итальянская мебель' />
                    <span>итальянская мебель</span>
                  </div>
                  <div className="features__list-item__inner-list__item">
                    <img src='/images/icon-garden.svg' alt='атриум-сад' />
                    <span>атриум-сад</span>
                  </div>
                  <div className="features__list-item__inner-list__item">
                    <img src='/images/icon-parking.svg' alt='подземный паркинг' />
                    <span>подземный паркинг</span>
                  </div>
                </div>
                
                <div className="features__desktop-item">
                  <div className="features__list-item__inner-list__item">
                    <img src='/images/icon-trainer.svg' alt='тренажерный зал' />
                    <span>тренажерный зал</span>
                  </div>
                  <div className="features__list-item__inner-list__item">
                    <img src='/images/icon-cinema.svg' alt='кинотеатр на крыше' />
                    <span>кинотеатр на крыше</span>
                  </div>
                  <div className="features__list-item__inner-list__item">
                    <img src='/images/icon-children-club.svg' alt='детский клуб' />
                    <span>детский клуб</span>
                  </div>
                  <div className="features__list-item__inner-list__item">
                    <img src='/images/icon-coworking.svg' alt='коворкинг' />
                    <span>коворкинг</span>
                  </div>
                </div>
              </div>
            </div>
            
            <button className="features__button">Записаться на VR-тур по комплексу</button>
          </section>

          <section id="about" className="about">
            <div className="about__title">
              <h2 className="about__title-text">Раваи — развитый и спокойный район на юге Пхукета, идеально подходящий для жизни, инвестиций и переезда с семьёй</h2>
              <a className="about__title-link" href="#">Показать на карте</a>
            </div>
            
            <div className="about__content">
              <div className="about__content-image-budda">
                <img  src='/images/budda-banner.png' alt='будда' />
              </div>
              
              <div className="about__content-image-cards">
                <img src='/images/about-banner.png' alt='About' />
                
                <ul className="about__content-cards">
                  <li className="about__content-card">
                    <span className="about__content-card__title">до пляжа</span>
                    <span className="about__content-card__desc">7 минут</span>
                  </li>
                  <li className="about__content-card">
                    <span className="about__content-card__title">до большого будды</span>
                    <span className="about__content-card__desc">15 минут</span>
                  </li>
                  <li className="about__content-card">
                    <span className="about__content-card__title">до аэропорта</span>
                    <span className="about__content-card__desc">44 км</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section id="planning" className="planning">
            <div className="planning__head">
              <h2 className="planning__head-title">Планировки</h2>
            </div>
            
            <div className="planning__slider-wrapper">
              <div className="planning__slider">
                <div className="swiper">
                  <div className="swiper-wrapper">
                    <div className={`swiper-slide planning__slide ${activeSlide === 'studio' ? 'swiper-slide-active' : ''}`}>
                      <button 
                        className={`slide-button ${activeSlide === 'studio' ? 'is-active' : ''}`}
                        onClick={() => setActiveSlide('studio')}
                      >
                        Студия
                      </button>
                    </div>
                    <div className={`swiper-slide planning__slide ${activeSlide === '1-bedroom' ? 'swiper-slide-active' : ''}`}>
                      <button 
                        className={`slide-button ${activeSlide === '1-bedroom' ? 'is-active' : ''}`}
                        onClick={() => setActiveSlide('1-bedroom')}
                      >
                        1 спальня
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <ul className="planning__list">
              <li>
                <div className="planning__card">
                  <div className="planning__card-info">
                    <div className="planning__card-info-head">
                      <h3 className="planning__card-info-head-title">
                        АППАРТАМЕНТЫ <br />
                        <span className="planning__card-info-head-title-desc">{currentData.title}</span>
                      </h3>
                    </div>
                    
                    <div className="planning__card-info-body">
                      <ul className="planning__card-info-body__sizes">
                        <li className="planning__card-info-body__sizes-item">
                          <span className="planning__card-info-body__sizes-item__value cost">{currentData.price}</span>
                          <span className="planning__card-info-body__sizes-item__text">Цена, м²</span>
                        </li>
                        <li className="planning__card-info-body__sizes-item">
                          <span className="planning__card-info-body__sizes-item__value size">{currentData.area}</span>
                          <span className="planning__card-info-body__sizes-item__text">Площадь</span>
                        </li>
                      </ul>
                      
                      <ul className="planning__card-info-body__positions">
                        <li className="planning__card-info-body__positions-text">
                          <ul className="planning__card-info-body__positions-list">
                            <li className="planning__card-info-body__positions-list-item">
                              <span className="planning__card-info-body__positions-list-item-title">Корпус А</span>
                              <span className="planning__card-info-body__positions-list-item-text">со 2-го по 7-й этаж</span>
                            </li>
                            <li className="planning__card-info-body__positions-list-item">
                              <span className="planning__card-info-body__positions-list-item-title">Корпус B</span>
                              <span className="planning__card-info-body__positions-list-item-text">с 1-го по 7-й этаж</span>
                            </li>
                          </ul>
                        </li>
                        
                        <li className="planning__card-info-body__positions-blocks">
                          <div className="up-blocks">
                            <svg className="up-blocks__item" width="42" height="53" viewBox="0 0 42 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M7.94099 0.0532227L0.600586 7.42609V27.1854L10.5835 36.0328L9.40907 38.3921L24.3835 52.2531L42.0005 51.6633V30.7243L7.94099 0.0532227Z" stroke="#7F7F7F" strokeWidth="0.899998"></path>
                              <text x="21" y="26" textAnchor="middle" dominantBaseline="central" fill="#7F7F7F" fontSize="14">d</text>
                            </svg>
                            <svg className="up-blocks__item" width="52" height="62" viewBox="0 0 52 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M6.50794 26.9638L31.5525 1.25342H50.9989V25.4862L45.6953 20.7578L17.7043 48.8324L22.7133 53.8563L15.9365 60.6533L4.74009 49.4234L7.68651 46.4682L5.32937 44.1041L7.09722 42.3309L1.49902 36.716L8.86508 29.328L6.50794 26.9638Z" stroke="#7F7F7F" strokeWidth="1.18135"></path>
                              <text x="26" y="28" textAnchor="middle" dominantBaseline="central" fill="#7F7F7F" fontSize="14">c</text>
                            </svg>
                            <svg className="up-blocks__item is-active" width="52" height="62" viewBox="0 0 52 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M39.2839 0.553711H23.1745L1.5 22.7228L9.11537 30.408L23.1745 60.8536H36.062V32.4772C35.5934 30.3489 37.4289 27.4522 38.4052 26.2698L50.9999 13.5596L39.2839 3.214V0.553711Z" stroke="#7F7F7F" strokeWidth="0.899998"></path>
                              <text x="26" y="31" textAnchor="middle" dominantBaseline="central" fill="#7F7F7F" fontSize="14">a</text>
                            </svg>
                            <svg className="up-blocks__item" width="42" height="53" viewBox="0 0 42 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M7.94099 0.0532227L0.600586 7.42609V27.1854L10.5835 36.0328L9.40907 38.3921L24.3835 52.2531L42.0005 51.6633V30.7243L7.94099 0.0532227Z" stroke="#7F7F7F" strokeWidth="0.899998"></path>
                              <text x="21" y="26" textAnchor="middle" dominantBaseline="central" fill="#7F7F7F" fontSize="14">b</text>
                            </svg>
                          </div>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="planning__card-info-bottom">
                      <div className="planning__card-info-bottom__terms">
                        <div className="planning__card-info-bottom__terms-title">Право собственности</div>
                        
                        <ul className="planning__card-info-bottom__terms-cards">
                          <li className="planning__card-info-bottom__terms-card">
                            <div className="planning__card-info-bottom__terms-card-text">
                              <span className="planning__card-info-bottom__terms-card-text__value">49%</span>
                              <span className="planning__card-info-bottom__terms-card-text__text">Freehold</span>
                            </div>
                            <div className="planning__card-info-bottom__terms-card-tooltip">
                              <img src='/images/tooltip.svg' alt='tooltip' /> 
                            </div>
                          </li>
                          <li className="planning__card-info-bottom__terms-card">
                            <div className="planning__card-info-bottom__terms-card-text">
                              <span className="planning__card-info-bottom__terms-card-text__value">51%</span>
                              <span className="planning__card-info-bottom__terms-card-text__text">Leasehold</span>
                            </div>
                            <div className="planning__card-info-bottom__terms-card-tooltip">
                              <img src='/images/tooltip.svg' alt='tooltip' /> 
                            </div>
                          </li>
                        </ul>
                        
                        <button className="planning__card-info-bottom__terms-button" onClick={() => handleOpenModal('booking')}>
                          Забронировать
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              
              <li className="planning__card-image">
                <img src={currentData.image} alt={`Планировка ${currentData.title}`} /> 
              </li>
              
              <li>
                <div className="planning__plans">
                  <div className="planning__plans-image">
                    <img src={currentData.planImage} alt={`План ${currentData.planName}`} />
                  </div>
                    
                  <div className="planning__plans-slider">
                    <button className="planning__plans-slider-arrow planning__plans-slider-arrow--left" onClick={handlePrevSlide}><img src='/images/icon-next.svg' alt='планировка'/></button>
                    <div className="planning__plans-slider-text">{currentData.planName}</div>
                    <button className="planning__plans-slider-arrow planning__plans-slider-arrow--right" onClick={handleNextSlide}><img src='/images/icon-next.svg' alt='планировка'/></button>
                  </div>
                  
                  <div className="planning__plans-desc">Тип планировки</div>
                </div>
              </li>
            </ul>
            
            <div className="planning__photo">
              <img src={currentData.image} alt={`Планировка ${currentData.title}`} /> 
            </div>
            <Modal isOpen={openModal === 'booking'} onClose={handleCloseModal}>
              <div className="booking-modal">
                <h3 className="booking-modal__title">Забронировать апартаменты</h3>
                <form className="booking-modal__form" onSubmit={handleBookingSubmit}>
                  <div className="booking-modal__form-group">
                    <label htmlFor="name">Имя</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name"
                      value={bookingForm.name}
                      onChange={handleBookingChange}
                      required
                    />
                  </div>
                  <div className="booking-modal__form-group">
                    <label htmlFor="phone">Телефон</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone"
                      value={bookingForm.phone}
                      onChange={handleBookingChange}
                      required
                    />
                  </div>
                  <button type="submit" className="booking-modal__submit">
                    Отправить заявку
                  </button>
                </form>
              </div>
            </Modal>
          </section>

          <section className="buy">
            <h2 className="buy__title">Как купить</h2>
            
            <ul className="buy__cards">
              <li className="buy__card">
                <div className="buy__card-text">Оставьте заявку и получите консультацию</div>
                <div className="buy__card-number">1</div>
              </li>
              <li className="buy__card">
                <div className="buy__card-text">Оставьте заявку и получите консультацию</div>
                <div className="buy__card-number">2</div>
              </li>
              <li className="buy__card">
                <div className="buy__card-text">Оставьте заявку и получите консультацию</div>
                <div className="buy__card-number">3</div>
              </li>
            </ul>
            
            <div className="fix">
              <div className="fix__image-wrapper">
                <img src='/images/fix-banner.jpg' className="fix__image" alt='fix banner'/>
              </div>
              
              <div className="fix__content">
                <div className="fix__content-text">
                  <span className="fix__content-text__title">Фиксируем цену на этапе пресейла</span>
                  <span className="fix__content-text__description">Депозит всего <br /> 100 000 БАТ</span>
                </div>
                
                <img src='/images/icon-fix.svg' className="fix__content-icon" alt='fix icon'/>
                
                <button className="fix__content-button" onClick={() => handleOpenModal('fixPrice')}>Зафиксировать цену</button>
              </div>
            </div>
            <Modal isOpen={openModal === 'fixPrice'} onClose={handleCloseModal}>
              <div className="fix-price-modal">
                <h3 className="fix-price-modal__title">Зафиксировать цену</h3>
                <form className="fix-price-modal__form" onSubmit={handleFixPriceSubmit}>
                  <div className="fix-price-modal__form-group">
                    <label htmlFor="name">Имя</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name"
                      value={fixPriceForm.name}
                      onChange={handleFixPriceChange}
                      required
                    />
                  </div>
                  <div className="fix-price-modal__form-group">
                    <label htmlFor="phone">Телефон</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone"
                      value={fixPriceForm.phone}
                      onChange={handleFixPriceChange}
                      required
                    />
                  </div>
                  <div className="fix-price-modal__form-group">
                    <label htmlFor="email">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      value={fixPriceForm.email}
                      onChange={handleFixPriceChange}
                      required
                    />
                  </div>
                  <div className="fix-price-modal__form-group">
                    <label htmlFor="comment">Комментарий</label>
                    <textarea 
                      id="comment" 
                      name="comment"
                      rows="4"
                      value={fixPriceForm.comment}
                      onChange={handleFixPriceChange}
                    ></textarea>
                  </div>
                  <button type="submit" className="fix-price-modal__submit">
                    Отправить заявку
                  </button>
                </form>
              </div>
            </Modal>
          </section>

          <section id="calculator" className="calc-progress">
            <div className="calculator">
              <div className="calculator__title">Рассчитайте доход <br /> с инвестиций</div>
              
              <form className="calculator__form">
                <div className="calculator__form-select">
                  <label htmlFor="house-select">Тип квартиры</label>
                  <select 
                    name="house" 
                    id="house-select"
                    value={apartmentType}
                    onChange={(e) => setApartmentType(e.target.value)}
                  >
                    <option value="0.2">Студия</option>
                    <option value="0.25">1 комнатная</option>
                    <option value="0.3">2 комнатная</option>
                    <option value="0.35">3 комнатная</option>
                    <option value="0.4">4 комнатная</option>
                  </select>
                </div>
                
                <div className="calculator__form-plus">+</div>
                
                <div className="calculator__form-range">
                  <label htmlFor="vol">Инвестиции</label>
                  <div className="span">{investmentAmount.toLocaleString()} БАТ</div>
                  <input 
                    type="range" 
                    id="vol" 
                    name="vol" 
                    min="100000" 
                    max="1000000" 
                    step="1000"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(parseInt(e.target.value))}
                  />
                </div>
              </form>
              
              <div className="calculator__summary">
                <span className="calculator__summary-title">Доход за три года</span>
                <span className="calculator__summary-value">{calculateIncome().toLocaleString()} БАТ</span>
              </div>
            </div>
            
            <div className="progress">
              <div className="progress__title">Строительные работы</div>
              <div className="progress__bar">
                <div className="progress__bar-fill is-visible" style={{width: '20%'}}></div>
              </div>
              <div className="progress__percent">20%</div>
            </div>
          </section>
          <section className="phuket">
            <div className="phuket__header">
              <h2 className="phuket__header-title">Нам можно доверять</h2>
              
              <div className="phuket__header-description">
                <div className="phuket__header-description-image">
                  
                  <img  src='/images/phuket-name.png' alt='phuket' />
                </div>
                <p className="phuket__header-description-text">
                  Мы работаем в сфере недвижимости Таиланда уже более 12 лет и по-настоящему любим свою работу
                </p>
              </div>
            </div>
            
            <div className="phuket__content">
              <ul className="phuket__cards">
                <li className="phuket__card">
                  <p>Специализируемся на продаже, аренде и управлении премиальной недвижимостью</p>
                  <div className="phuket__card-image">
                    <img  src='/images/vector.svg' alt='phuket' />
                  </div>
                </li>
                <li className="phuket__card">
                  <p>Фокус на проверенных объектах, юридической прозрачности и инвестиционной эффективности</p>
                  <div className="phuket__card-image">
                    <img  src='/images/vector.svg' alt='phuket' />
                  </div>
                </li>
                <li className="phuket__card">
                  <p>Полное сопровождение на всех этапах от подбора до управления</p>
                  <div className="phuket__card-image">
                    <img  src='/images/vector.svg' alt='phuket' />
                  </div>
                </li>
              </ul>
              
              <div className="phuket__image">
                
                <img  src='/images/phuket-villa-Bro.png' alt='phuket villa' />
              </div>
            </div>
          </section>
          <section id="contacts" className="managers">
            <ul className="managers__list">
              <li className="managers__list-item">
                <div className="managers__list-item-image">
                  <img  src='/images/managers-1.png' alt='manager' />
                </div>
                <div className="managers__list-item-name">Антон Горбунов</div>
              </li>
              <li className="managers__list-item">
                <div className="managers__list-item-image">
                  <img  src='/images/managers-2.png' alt='manager' />
                </div>
                <div className="managers__list-item-name">Константин Елисеев</div>
              </li>
            </ul>
            
            <div className="managers__form">
              <h2 className="managers__form-title">ТОП менеджеры Phuket Elite свяжутся с вами сразу после заявки</h2>
              <form onSubmit={handleManagerSubmit}>
                <input 
                  type="text" 
                  placeholder="Ваше имя" 
                  name="name"
                  value={managerForm.name}
                  onChange={handleManagerChange}
                  required 
                />
                <input 
                  type="tel" 
                  placeholder="Номер телефона" 
                  name="phone"
                  value={managerForm.phone}
                  onChange={handleManagerChange}
                  required 
                />
                <button type="submit">Отправить</button>
                <p className="managers__form-description">
                  Отправляя данную форму вы соглашаетесь с политикой конфиденциальности и даёте своё согласие на обработку персональных данных
                </p>
              </form>
            </div>
          </section>
          <section className="faq">
            <h2 className="faq__title">FAQ</h2>
            
            <ul className="faq__list">
             <li className="faq__accordion">
                <div 
                  className="faq__accordion-header" 
                  onClick={() => toggleAccordion(0)}
                >
                  <h3 className="faq__accordion-title">визовый статус при покупке</h3>
                  <div className={`faq__accordion-icon ${activeAccordion === 0 ? 'is-open' : ''}`}>
                    <svg data-v-e40e344a="" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-v-e40e344a="" d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                    
                  </div>
                </div>
                
                <div 
                  className={`faq__accordion-content ${activeAccordion === 0 ? 'is-open' : ''}`}>
                  <p>
                    По новой программе инвесторы смогут получить ВНЖ, если купят жилой объект стоимостью от 500 000 €
                  </p>
                </div>
              </li>


             <li className="faq__accordion">
                <div 
                  className="faq__accordion-header" 
                  onClick={() => toggleAccordion(1)}
                >
                  <h3 className="faq__accordion-title">визовый статус при покупке</h3>
                  <div className={`faq__accordion-icon ${activeAccordion === 1 ? 'is-open' : ''}`}>
                    <svg data-v-e40e344a="" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-v-e40e344a="" d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                    
                  </div>
                </div>
                
                <div 
                  className={`faq__accordion-content ${activeAccordion === 1 ? 'is-open' : ''}`}>
                  <p>
                    Для покупки недвижимости в Таиланде потребуется паспорт, загранпаспорт и подтверждение финансовой состоятельности.
                  </p>
                </div>
              </li>
             <li className="faq__accordion">
                <div 
                  className="faq__accordion-header" 
                  onClick={() => toggleAccordion(2)}
                >
                  <h3 className="faq__accordion-title">можно ли сдать самостоятельно</h3>
                  <div className={`faq__accordion-icon ${activeAccordion === 2 ? 'is-open' : ''}`}>
                    <svg data-v-e40e344a="" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-v-e40e344a="" d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                    
                  </div>
                </div>
                
                <div 
                  className={`faq__accordion-content ${activeAccordion === 2 ? 'is-open' : ''}`}>
                  <p>
                   Стандартный срок оформления визы составляет от 3 до 5 рабочих дней.
                  </p>
                </div>
              </li>
             <li className="faq__accordion">
                <div 
                  className="faq__accordion-header" 
                  onClick={() => toggleAccordion(3)}
                >
                  <h3 className="faq__accordion-title">стоимость</h3>
                  <div className={`faq__accordion-icon ${activeAccordion === 3 ? 'is-open' : ''}`}>
                    <svg data-v-e40e344a="" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path data-v-e40e344a="" d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                    
                  </div>
                </div>
                
                <div 
                  className={`faq__accordion-content ${activeAccordion === 3 ? 'is-open' : ''}`}>
                  <p>
                   Стандартный срок оформления визы составляет от 3 до 5 рабочих дней.
                  </p>
                </div>
              </li>
             
              
              
            </ul>
          </section>
          <section className="request">
            <form onSubmit={handleRequestSubmit}>
              <div className="request__form-group">
                <h2>Оставьте заявку</h2>
                <div className="request__form-group__inputs">
                  <input 
                    type="text" 
                    id="name" 
                    placeholder="Имя" 
                    name="name"
                    value={requestForm.name}
                    onChange={handleRequestChange}
                    required 
                  />
                  <input 
                    type="tel" 
                    id="phone" 
                    placeholder="Номер телефона" 
                    name="phone"
                    value={requestForm.phone}
                    onChange={handleRequestChange}
                    required 
                  />
                  <select 
                    name="planning" 
                    id="planning" 
                    value={requestForm.planning}
                    onChange={handleRequestChange}
                    required
                  >
                    <option value="" disabled>Планировка</option>
                    <option value="Студия">Студия</option>
                    <option value="1-спальная">1-спальная</option>
                    <option value="2-спальная">2-спальная</option>
                    <option value="Пентхаус">Пентхаус</option>
                    <option value="Угловая">Угловая</option>
                  </select>
                </div>
                <div className="request__form-submit">
                  <button type="submit">Отправить</button>
                  <p>
                    Отправляя данную форму вы соглашаетесь с политикой конфиденциальности и даёте своё согласие на обработку персональных данных
                  </p>
                </div>
              </div>
            </form>
          </section>

          <footer className="footer">
            <div className="footer__head">
            
              <a href='#calculator'  className="footer__head-button">Получить персональный расчёт</a>
              
              
              <div className="footer__phuket-desktop">
                <img src='/images/phuket-name.png' alt='phuket'/>
              </div>
              
              <div className="footer__head-logo">
                <img src='/images/logo.svg' alt='NEXT'/>
              </div>
            </div>
            
            <div className="footer__body">
              <div className="footer__body-logotype">
                <img src='/images/phuket-name.png' alt='phuket'/>
              </div>
              
              <div className="footer__body-links">
                <ul className="footer__body-list">
                  <li className="footer__body-list-item"><a href="#">О проекте</a></li>
                  <li className="footer__body-list-item"><a href="#planning">Планировки</a></li>
                  <li className="footer__body-list-item"><a href="#calculator">Доходность</a></li>
                  <li className="footer__body-list-item"><a href="#about">Район</a></li>
                </ul>
                
                <ul className="footer__body-list">
                  <li className="footer__body-list-item"><a href="#">Адрес шоу-рума в Пхукете и представительства в Москве</a></li>
                  <li className="footer__body-list-item"><a href="mailto:почта">почта</a></li>
                </ul>
              </div>
            </div>
            
            <div className="footer__bottom">
              <div className="footer__bottom-links">
                <ul className="footer__body-list footer__body-list-item__policy">
                  <li className="footer__body-list-item"><a href="#">договор оферты</a></li>
                  <li className="footer__body-list-item"><a href="#">политика конфиденциальности</a></li>
                </ul>
              </div>
              
              <div className="footer__bottom-text">
                <p>
                  2025 © Next Point Condominium. Все права защищены. <br />
                  Не является публичной офертой. Срок сдачи 1 кв. 2028
                </p>
              </div>
            </div>
          </footer>
        </div>
      </div>
      
    </div>
  );
}

export default App;
