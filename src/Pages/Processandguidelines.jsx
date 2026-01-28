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
          <h2 className="breadcrumb-title">Process & Guidelines</h2>
          <ul className="breadcrumb-menu">
            <li><a href="/">Home</a></li>
            <li className="active">Process & Guidelines</li>
          </ul>
        </div>
      </div>
       <div className="department-single-area py-120">
      <div className="container">
        <div className="department-single-wrapper">
          <div className="row">
            <div className="col-xl-4 col-lg-4">
              <div className="department-sidebar">
                <div className="widget category">
                  <h4 className="widget-title">Process &amp; Guidelines</h4>
                  <div className="category-list">
                    <a href="/Processandguidelines" className="active">
                      <i className="far fa-long-arrow-right"></i>Process &amp; Guidelines
                    </a>
                    <a href="https://forms.gle/2ufgKjdJKGz25Xi89">
                      <i className="far fa-long-arrow-right"></i>Enquiry Form
                    </a>
                    <a href="/Admissions">
                      <i className="far fa-long-arrow-right"></i>Brochure
                    </a>
                    <a href="/TC">
                      <i className="far fa-long-arrow-right"></i>Transfer Certificate
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-8 col-lg-8">
              <div className="department-details">
                <h4>Admission Process and Guidelines at MVS</h4>
                <p className="mb-20 mt-20">
                  At Macro Vision School, we follow a structured admission process designed to ensure fairness and transparency...
                </p>

                <h5>Admission for Pre-Primary to Class II</h5>
                <p className="mb-20 mt-20">
                  <b>No Entrance Exam Required :</b> For students seeking admission from Nursery to Class II, there is no formal entrance exam.
                </p>
                <p className="mb-20 mt-20">
                  <b>Interaction Session: </b> The admission process involves a simple interaction with the child and parents...
                </p>

                <h5>Admission for Classes III to XII</h5>
                <p className="mb-20 mt-20">
                  <b>Entrance Exam:</b> Admissions for Classes III to XII are based on available vacancies...
                </p>
                <p className="mb-20 mt-20">
                  <b>Subjects Tested: </b> The entrance test covers core subjects, including English, Mathematics, and Science.
                </p>
                <p className="mb-20 mt-20">
                  <b>Interaction with Parents: </b> In addition to the entrance exam, an interaction session with parents is conducted...
                </p>

                <h5>General Admission Guidelines</h5>
                <p className="mb-20 mt-20"><b>Age Criteria: </b> The minimum age for admission to Nursery is 3 years...</p>
                <p className="mb-20 mt-20"><b>Application Form: </b> Admission forms are available at the school office...</p>
                <p className="mb-20 mt-20"><b>Submission of Documents: </b> Along with the completed application form, the following documents must be submitted:</p>

                <ol>
                  <li>4 Passport-size Photos (Student and Parents)</li>
                  <li>Original T.C</li>
                  <li>Copy of Previous Year Marksheet</li>
                  <li>Copy of Birth Certificate</li>
                  <li>Copy of Bank Passbook (Parents) and Parent’s PAN card</li>
                  <li>Original Migration/Registration (for Class IX and XI)</li>
                  <li>Copy of updated Aadhar Card (Complete and Correct)</li>
                  <li>Copy of Samagra ID (only for students from Madhya Pradesh)</li>
                  <li>Copy of Caste Certificate</li>
                </ol>

                <h5 className="mt-20">Eligibility and Admission Confirmation</h5>
                <p className="mb-20 mt-20"><b>Eligibility: </b> Admission is granted based on the availability of seats...</p>
                <p className="mb-20 mt-20"><b>Confirmation of Admission: </b> Once the admission is confirmed, parents will receive a confirmation letter from the school.</p>

                <h5 className="mt-20">Important Notes for Parents</h5>
                <p className="mb-20 mt-20"><b>Registration: </b> Registering for admission does not guarantee admission...</p>
                <p className="mb-20 mt-20"><b>Fee Payment: </b> All fees must be paid by the deadlines specified...</p>
                <p className="mb-20 mt-20"><b>Withdrawal Policy: </b> In case of withdrawal after admission, no fees will be refunded...</p>

                <h5 className="mt-20">Admission for Class XI</h5>
                <p className="mb-20 mt-20"><b>Streams Offered: </b> Science and Commerce streams are offered...</p>
                <p className="mb-20 mt-20"><b>Entrance Test: </b> Students applying from boards other than CBSE must clear the school’s entrance test...</p>

                <h5 className="mt-20">School Visit and Interaction</h5>
                <p className="mb-20 mt-20"><b>Campus Tour: </b> Parents are encouraged to visit the school and meet the admissions team...</p>
                <p className="mb-20 mt-20"><b>Parent Orientation: </b> Before the commencement of the academic year, parents will be invited to an orientation session...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
      <Footer />
     </>
 );
}
export default Annualcalendar;