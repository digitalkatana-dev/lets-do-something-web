import React from 'react';
import Slider from 'react-slick';
import './carousel.scss';

const Carousel = ({ data }) => {
	const settings = {
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
	};
	return (
		<Slider {...settings} className='slide' autoplay>
			{data?.map((item) => {
				const displayName = `${item.uploadedBy.firstName} ${item.uploadedBy.lastName}`;
				return (
					<a
						key={item._id}
						href={item.image}
						className='pic-link'
						target='_blank'
						rel='noreferrer'
					>
						<div className='pic-warpper'>
							<img src={item.image} alt='test' />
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
