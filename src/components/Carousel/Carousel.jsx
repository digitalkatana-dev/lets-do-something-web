import React from 'react';
import SlickSlider from 'react-slick';
import './carousel.scss';

// Handles both interop shapes (module object or the component itself)
const Slider = SlickSlider.default ?? SlickSlider;

const Carousel = ({ memories }) => {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <Slider {...settings} className='slide' autoplay>
      {memories?.map((item) => {
        const displayName = `${item?.createdBy?.firstName} ${item?.createdBy?.lastName}`;
        const API_URL =
          import.meta.env.VITE_API_URL ??
          'https://dosomething-backend.onrender.com';
        const imageUrl = item.image?.startsWith('http')
          ? item.image // old Cloudinary records
          : `${API_URL}${item.image}`;

        return (
          <a
            key={item._id}
            href={imageUrl}
            className='pic-link'
            target='_blank'
            rel='noreferrer'
          >
            <div className='pic-wrapper'>
              <img src={imageUrl} alt='test' />
              <div className='overlay'>
                <h5>{item.location + ' ' + item.date}</h5>
                <h5>Uploaded by: {displayName}</h5>
              </div>
            </div>
          </a>
        );
      })}
    </Slider>
  );
};

export default Carousel;
