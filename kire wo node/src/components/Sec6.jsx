import React from "react";
import './social.css'

const Sec6 = () => {
    return (
        <div className="main6">
    <div className=" bg-[#333333] text-[#c6c6c6] flex justify-between items-center">
        <div class="address ml-16 mt-4 text-center">
            <h2 id="hea">Address</h2>
          <pre className="te">  <h4 id="add">374, Kamarajar Rd, opp. <br />
                        NGR School, Lion Stop, Alamelu Nagar,<br />
                        Masakali Palayam, Coimbatore, <br />
                        Tamil Nadu 641004  </h4>     </pre>           
          
        </div>

        <div class="social-icons mr-[170px] mt-[-10px]">
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"></link>
          <h2 className="flex justify-center">Social links</h2>
          <a className="ic" href="https://www.instagram.com/kaapi_infinitea/" target="_blank"><i class="fa-brands fa-instagram"></i></a>
          <a className="ic" href="https://www.linkedin.com/" target="_blank"><i class="fa-brands fa-linkedin"></i></a>
          <a className="ic" href="https://www.facebook.com/"><i class="fa-brands fa-facebook" target="_blank"></i></a>
          
          <a className="ic" href="https://maps.app.goo.gl/rXxzXMAvqkRggAWK8"><i class="fa-brands fa-google"></i></a>
        </div>

        <div class="d mr-16 mt-[-80px]  text-center">
            <h2>Contact us by:</h2> <br />
            
            <h4><a className="ic" href="mailto:kaapinfinitea@gmail.com">kaapinfinitea@gmail.com</a></h4>
            <h4><a className="ic" href="tel:8248097281">9790477857</a></h4>
            </div>
        
    </div>
    <div className="text-center pb-1 bg-[#333333] text-[#c6c6c6] items-center">
        
        
        <h6>All rights reserved © Kaapi infinitea </h6>
        
        
    </div>
    </div>
    )
}
export default Sec6