import React from 'react'
import Footer from './Footer'

const PrivacyPolicy = () => {
  return (
    <>
      <div className='container'>

        <div style={{ color: 'gray' }}>
          <h1 style={{ marginTop: '10px', fontWeight: 600, color: 'grey', fontSize: '30px' }}>Privacy Policy</h1> <br />

          <h5 style={{ fontWeight: 700, fontSize: '15px' }}>Last Updated: October 20th, 2025</h5>
        </div>

        <div style={{ color: 'gray', marginTop: '10px' }}>
          <ol>

            <li style={{ fontWeight: 600, fontSize: '20px' }}>
              Introduction</li>


            <p>This Privacy Policy describes how Business and Beyond (“we”, “our”, or “us”) collects, uses, and protects information obtained from users of our website, mobile application, and web application. <br /> <br />

              Kannadigara Vyaapaara Vedike (KaVyaaVe) is an initiative of Business and Beyond designed to connect business owners from diverse sectors. Through our digital platforms, users can share referrals, track weekly business outcomes, and connect with other entrepreneurs to foster collaborative growth. <br /><br />

              We are committed to ensuring that your privacy is protected. Any information provided by you while using our digital platforms will only be used in accordance with this Privacy Policy.</p> <br />



            <li style={{ fontWeight: 600, fontSize: '20px' }}>
              Information We Collect</li>
            <p>We may collect the following information when you register, use our applications, or interact with us:</p>

            <ul>

              <li> Name and contact details (including email address and phone number) </li>
              <li> Business details and category </li>

              <li>  Demographic information such as postal code and preferences  </li>

              <li>
                Data related to referrals, connections, and business activities generated within the app </li>

              <li>
                Technical information such as device identifiers, login timestamps, and session details (for security and analytics) </li>
            </ul> <br />
            <p>We do not collect or store sensitive financial information unless explicitly required for business purposes and agreed upon by you.</p>


            <li style={{ fontWeight: 600, fontSize: '20px' }}>
              Purpose of Data Collection</li>
            <ul>
              <li>Enable networking and referral functionalities within the KaVyaaVe ecosystem
              </li>
              <li> Facilitate business insights, reporting, and analytics
              </li>

              <li>  Improve our products, services, and overall user experience  </li>

              <li>
                Maintain internal records and enhance platform performance </li>

              <li>
                Communicate updates, offers, or opportunities relevant to your business </li> <br />

              <li>
                Ensure compliance with applicable legal and regulatory requirements
              </li>
            </ul> <br />



            <li style={{ fontWeight: 600, fontSize: '20px' }}>
              Data Retention and Deletion Policy</li>
            <p>
              We retain your personal information only for as long as necessary to fulfill the purposes outlined above or as required by applicable law. <br /> <br />

              Users can delete their accounts at any time via the “Delete Account” option in the mobile app or web app. <br /> <br />

              Upon account deletion, all Personally Identifiable Information (PII) such as name, contact details, and business identifiers will be permanently erased from our active systems. <br /> <br />

              Certain non-identifiable data (e.g., aggregated referral analytics, statistical trends) may continue to be retained for business analysis, provided that it cannot be traced back to any individual. <br /> <br />

              Deletion of non-PII analytics data is avoided to maintain application database integrity.
            </p>


            <li style={{ fontWeight: 600, fontSize: '20px' }}>
              Use of Cookie</li>

            <p>Our public website currently does not use cookies. <br /> <br />

              Our web application uses cookies only to store secure refresh tokens required for maintaining your authenticated session. <br /> <br />

              These cookies are strictly functional and do not track user behavior or store personal data. <br /> <br />

              Users may clear cookies through their browser settings, though this may impact login persistence or functionality.</p>



            <li style={{ fontWeight: 600, fontSize: '20px' }}>
              Data Security</li>
            <p>We are committed to ensuring the security of your information. Appropriate technical, administrative, and physical safeguards are in place to protect data against unauthorized access, alteration, disclosure, or destruction.</p>

            <li style={{ fontWeight: 600, fontSize: '20px' }}>
              Controlling Your Personal Information</li>
            <p>You have the right to:</p>

            <ul>
              <li>Access or correct your personal information stored with us.
              </li>
              <li>Restrict or object to the use of your data for marketing or promotional purposes.
              </li>

              <li>  Delete your account and associated personal data through the app interface or by contacting us directly.  </li>

            </ul>

            <p>
              We will not sell, distribute, or lease your personal information to third parties unless required by law or with your explicit consent.
            </p>


            <li style={{ fontWeight: 600, fontSize: '20px' }}>
              Policy Updates</li>

            <p> Business and Beyond may update this Privacy Policy periodically to align with evolving business practices or regulatory requirements. The “Last Updated” date will reflect the most recent changes. Users are encouraged to review this page periodically.</p>

            <li style={{ fontWeight: 600, fontSize: '20px' }}>
              Contact Information</li>

            <p>If you have any questions, concerns, or requests related to this policy or your personal data, please contact:.</p>
            <h4 style={{ fontWeight: 700, fontSize: '15px' }}>Business and Beyond </h4>
            <p>N-1505, Purva Highlands, Off Kanakapura Road,
              Mallasandra, Bengaluru, Karnataka, 560109</p>



          </ol>
        </div>


        <button style={{ color: ' #05389eff', backgroundColor: '#eef2ff', borderRadius: '5px', padding: '10px', border: '#eef2ff', marginTop: '20px', fontWeight: 600 }}>  View Data Rention  & Delition Policy</button>




      </div>

       <br />
       <Footer></Footer>
    </>
  )
}

export default PrivacyPolicy