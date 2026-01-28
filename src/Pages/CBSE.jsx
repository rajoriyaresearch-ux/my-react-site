import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const Annualcalendar = () => {
  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">MANDATORY PUBLIC DISCLOSURE</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">MANDATORY PUBLIC DISCLOSURE</li>
          </ul>
        </div>
      </div>
       (
    <div className="team-area py-120">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 mx-auto">
            <div className="site-heading text-center">
              <span className="site-title-tagline">
                <i className="far fa-book-open-reader"></i> MANDATORY PUBLIC DISCLOSURE
              </span>
            </div>
          </div>
        </div>

        {/* General Information */}
        <div className="row">
          <h3 className="mb-20">GENERAL INFORMATION:</h3>
          <hr />
          <table className="table table-hover">
            <tbody>
              <tr>
                <th>S.NO.</th>
                <th>INFORMATION</th>
                <th>DETAILS</th>
              </tr>
              <tr>
                <td>1</td>
                <td>NAME OF THE SCHOOL</td>
                <td>MACRO VISION SCHOOL</td>
              </tr>
              <tr>
                <td>2</td>
                <td>AFFILIATION NO.(IF APPLICABLE)</td>
                <td>1031207</td>
              </tr>
              <tr>
                <td>3</td>
                <td>SCHOOL CODE (IF APPLICABLE)</td>
                <td>51225</td>
              </tr>
              <tr>
                <td>4</td>
                <td>COMPLETE ADDRESS WITH PIN CODE</td>
                <td>Indore road chhegaondevi khandwa 450771</td>
              </tr>
              <tr>
                <td>5</td>
                <td>PRINCIPAL NAME &amp; QUALIFICATION:</td>
                <td>MS. Payal Patel, MBA, MA INTERNATIONAL RELATION. M.ED</td>
              </tr>
              <tr>
                <td>6</td>
                <td>SCHOOL EMAIL ID</td>
                <td>macrovisionknw@gmail.com</td>
              </tr>
              <tr>
                <td>7</td>
                <td>CONTACT DETAILS (LANDLINE/MOBILE)</td>
                <td>+91-9516080111</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Documents and Information */}
        <h3 className="mb-20 mt-20">DOCUMENTS AND INFORMATION:</h3>
        <hr />
        <table className="table table-hover">
          <thead>
            <tr>
              <th>S.NO.</th>
              <th>DOCUMENTS/INFORMATION</th>
              <th>UPLOAD DOCUMENTS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>AFFILIATION PAPERS</td>
              <td><a href="assets/AffiliationPapers.pdf">View</a></td>
            </tr>
            <tr>
              <td>2</td>
              <td>SOCIETY REGISTRATION</td>
              <td><a href="assets/SOCIETY.pdf">View</a></td>
            </tr>
            <tr>
              <td>3</td>
              <td>NOC</td>
              <td><a href="assets/noc.pdf">View</a></td>
            </tr>
            <tr>
              <td>4</td>
              <td>RECOGNITION CERTIFICATE</td>
              <td><a href="assets/RecognitionCertificate.pdf">View</a></td>
            </tr>
            <tr>
              <td>5</td>
              <td>BUILDING SAFETY CERTIFICATE</td>
              <td><a href="assets/BuildingSafetyCertificateMVS.pdf">View</a></td>
            </tr>
            <tr>
              <td>6</td>
              <td>FIRE SAFETY CERTIFICATE</td>
              <td><a href="assets/FireSafetyCertificate.pdf">View</a></td>
            </tr>
            <tr>
              <td>8</td>
              <td>WATER, HEALTH AND SANITATION CERTIFICATES</td>
              <td><a href="assets/ACEScanner20250111.pdf">View</a></td>
            </tr>
            <tr>
              <td>9</td>
              <td>MANDATORY PUBLIC DISCLOSURE</td>
              <td><a href="assets/Mandatory Disclosure _ SARAS 6.0.pdf">View</a></td>
            </tr>
          </tbody>
        </table>

        {/* Result and Academics */}
        <h3 className="mt-20 mb-20">RESULT AND ACADEMICS:</h3>
        <hr />
        <table className="table table-hover">
          <thead>
            <tr>
              <th>S.NO.</th>
              <th>DOCUMENTS/INFORMATION</th>
              <th>UPLOAD DOCUMENTS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>FEE STRUCTURE OF THE SCHOOL</td>
              <td><a href="assets/fee.jpeg">View</a></td>
            </tr>
            <tr>
              <td>2</td>
              <td>ANNUAL CALENDAR</td>
              <td><a href="assets/AnnualCalendar.pdf">View</a></td>
            </tr>
            <tr>
              <td>4</td>
              <td>SCHOOL MANAGEMENT COMMITTEE</td>
              <td><a href="assets/smc.pdf">View</a></td>
            </tr>
            <tr>
              <td>5</td>
              <td>PARENTS TEACHER'S ASSOCIATION</td>
              <td><a href="assets/pta.pdf">View</a></td>
            </tr>
            <tr>
              <td>6</td>
              <td>SELF CERTIFICATION PROFORMA</td>
              <td><a href="assets/SelfCertificationProforma.pdf">View</a></td>
            </tr>
          </tbody>
        </table>

        {/* Final Result Section */}
        <h3 className="mt-20 mb-20">Result</h3>
        <hr />
        <table className="table table-hover">
          <tbody>
            <tr>
              <td>7</td>
              <td>LAST THREE YEAR RESULT</td>
              <td><a href="assets/Result.pdf">View</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
      <Footer />
     </>
 );
}
export default Annualcalendar;