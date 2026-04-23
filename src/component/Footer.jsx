const Footer = () => {
  const hour = new Date().getHours();
  const openHours = 10;
  const clossingHours = 22;
  const isOpen = hour >= openHours && hour <= clossingHours;
  // console.log(isOpen);
  // if (hour >= openHours && hour <= clossingHours)
  // 	if (
  // 		hour >= openHours &&
  // 		hour <= clossingHours
  // 	)
  // 		alert("we're currently open");
  // 	else {
  // 		alert("we're closed at the moment");
  // 	}
  return (
    <footer className='footer'>
      {isOpen ? (
        <div className='order'>
          <p>
            We'er currently open from {openHours}
            :00 AM, to {clossingHours}:00 PM, Come visit us or order{' '}
            <a className='online' href='#'>
              online
            </a>
          </p>
          <button className='btn'>Order</button>
        </div>
      ) : (
        <div className='order'>
          <p>
            We're happy to welcome you between {''}
            {openHours}:00 and {clossingHours}:00.
          </p>
        </div>
      )}
    </footer>
  );
};

export default Footer;
