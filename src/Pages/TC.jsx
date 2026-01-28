import React from 'react';
import Header from './Header';
import Footer from './Footer';
import '../assets/css/style.css';

const tcList = [
  { scholarNo: '285', name: 'Prataksh Patidar', file: 'Prataksh Patidar.pdf' },
  { scholarNo: '286', name: 'JEET KUMAWAT', file: '286.pdf' },
  { scholarNo: '277', name: 'MUSTAFA HUSSAIN', file: '277.pdf' },
  { scholarNo: '276', name: 'ASHMITA CHOUDHRAY', file: '276.pdf' },
  { scholarNo: '245', name: 'NAMI GURJAR', file: '245.pdf' },
  { scholarNo: '219', name: 'ASHMITA CHOUDHRAY', file: 'Ashmita Choudhary.pdf' },
  { scholarNo: '244', name: 'ARUSH GURJAR', file: 'Aarush Gurjar.pdf' },
  { scholarNo: '216', name: 'PREET MARCHANT', file: '216.pdf' },
  { scholarNo: '231', name: 'VAIDIK GANGRADE', file: '231.pdf' },
  { scholarNo: '228', name: 'KRISHNA KUSHWAH', file: '228.pdf' },
  { scholarNo: '215', name: 'PRAKHAR MARCHANT', file: '215.pdf' },
  { scholarNo: '214', name: 'TRISHANT DEVRE', file: '214.pdf' },
  { scholarNo: '232', name: 'SHIVAM YADAV', file: '232.pdf' },
  { scholarNo: '223', name: 'ALARK NAYAK', file: '223.pdf' },
  { scholarNo: '240', name: 'PIYUSH BAJAJ', file: '240.pdf' },
  { scholarNo: '221', name: 'ANSHIKA MALVIYA', file: '221.pdf' },
  { scholarNo: '227', name: 'RUDRA MALVIYA', file: '227.pdf' },
  { scholarNo: '245', name: 'HIMANI BIRLA', file: '245.pdf' },
  { scholarNo: '243', name: 'VATSAL GOUTAM', file: '243.pdf' },
  { scholarNo: '217', name: 'PRAYAGRAJ MALAKAR', file: '217.pdf' },
  { scholarNo: '247', name: 'KANHA RATHORE', file: '247.pdf' },
  { scholarNo: '183', name: 'HIMANI BIRLA', file: '183.pdf' },
  { scholarNo: '241', name: 'REYANSH VERMA', file: '241.pdf' },
  { scholarNo: '220', name: 'VARAD GEETE', file: '220.pdf' },
  { scholarNo: '229', name: 'DAIVIK MANWARE', file: '183.pdf' },
  { scholarNo: '218', name: 'RISHABH KHEDEKAR', file: '218.pdf' },
  { scholarNo: '252', name: 'AROHI SONI', file: '252.pdf' },
  { scholarNo: '244', name: 'SHASHIRAJ SOLANKI', file: '244.pdf' },
  { scholarNo: '255', name: 'SARTHAK KOGE', file: '255.pdf' },
  { scholarNo: '256', name: 'SANIDHYA PATEL', file: '256.pdf' },
  { scholarNo: '247', name: 'CHETAS PATEL', file: '247.pdf' },
  { scholarNo: '253', name: 'AARAV UPADHYAY', file: '253.pdf' },
  { scholarNo: '246', name: 'TANISHK GURJAR', file: '246.pdf' },
  { scholarNo: '250', name: 'ANKIT KAR', file: '250.pdf' },
  { scholarNo: '235', name: 'SANAYA JAIN', file: '235.pdf' },
  { scholarNo: '250', name: 'MUFADDAL MUNDIWALA', file: 'Mufaddal Mundiwala.pdf' },
  { scholarNo: '235', name: 'SAHAJ RATHORE', file: 'Sahaj Rathore.pdf' },
  { scholarNo: '048', name: 'SAI RATHORE', file: 'Sai Rathore.pdf' },
  { scholarNo: '005', name: 'DOYEL AHUJA', file: 'Doyel Ahuja.pdf' },
  { scholarNo: '022', name: 'ANSH KHEDEKAR', file: 'Ansh Khedekar.pdf' },
  { scholarNo: '039', name: 'VEDANSH POTPHODE', file: 'Vedansh Potphode.pdf' },
  { scholarNo: '044', name: 'ANSH DUBEY', file: 'Ansh Dubey.pdf' },
  { scholarNo: '058', name: 'VEERPRATAP SINGH SOLANKI', file: 'Veerpratap Singh Solanki.pdf' },
  { scholarNo: '015', name: 'DEEPANSHU GARGAVA', file: 'Deepanshu Gargava.pdf' },
  { scholarNo: '049', name: 'BHAVYA JAIN', file: 'Bhavya Jain.pdf' },
  { scholarNo: '050', name: 'SHAYNA KAUR SALUJA', file: 'Shayna Kaur Saluja.pdf' },
  { scholarNo: '057', name: 'GURDIT SINGH KHANDPURE', file: 'Gurdit Singh Khandpure.pdf' },
  { scholarNo: '053', name: 'NIHAR JADHAV', file: 'Nihar Jadhav.pdf' },
  { scholarNo: '056', name: 'HARJAS KAUR KHANDPURE', file: 'Harjas Kaur Khandpure.pdf' },
  { scholarNo: '030', name: 'AARAV SINGH CHOUHAN', file: 'Aarav Singh Chouhan.pdf' },
  { scholarNo: '036', name: 'HIMANSHI SAINI', file: 'Himanshi Saini.pdf' },
  { scholarNo: '055', name: 'BHASKAR YADAV', file: 'Bhaskar Yadav.pdf' },
  { scholarNo: '040', name: 'VAISHANVI POTPHODE', file: 'Vaishanvi Potphode.pdf' },
  { scholarNo: '046', name: 'BHAVYANSH SABBANI', file: 'Bhavyansh Sabbani.pdf' },
  { scholarNo: '037', name: 'HARDIK SAINI', file: 'Hardik Saini.pdf' },
  { scholarNo: '042', name: 'NAMASVI RATHORE', file: 'Namasvi Rathore.pdf' },
  { scholarNo: '054', name: 'APARNA SHARMA', file: 'Aparna Sharma.pdf' },
  { scholarNo: '038', name: 'AYANSH DHARKAR', file: 'Ayansh Dharkar.pdf' },
  { scholarNo: '001', name: 'KUSHAGRA PARAKH', file: 'Kushagra Parakh 6.pdf' },
  { scholarNo: '021', name: 'YUVRAJ SINGH RAJPAL', file: 'Yuvraj Singh Rajpal 10.pdf' },
  { scholarNo: '025', name: 'NAKSH PATIDAR', file: 'Naksh Patidar 7.pdf' },
   { scholarNo: '013', name: 'VIHAN MALVIYA', file: 'Vihan Malviya.pdf' },
  { scholarNo: '009', name: 'HARSHIT JAIN', file: 'Harshit Jain.pdf' },
  { scholarNo: '003', name: 'HIMANSHI JAISWAL', file: 'Himanshi Jaiswal.pdf' },
  { scholarNo: '014', name: 'AYAAN MALVIYA', file: 'Ayaan Malviya.pdf' },
  { scholarNo: '023', name: 'MOHAMMAD HASNAIN PATEL', file: 'Mohammad Hasnain Patel.pdf' },
  { scholarNo: '010', name: 'ANIKA DALE', file: 'Anika Dale.pdf' },
  { scholarNo: '011', name: 'ANUJ DALE', file: 'Anuj Dale.pdf' },
  { scholarNo: '007', name: 'DHRUV MISHRA', file: 'Dhruv Mishra.pdf' },
  { scholarNo: '018', name: 'PARIKSHIT SINGH RATHORE', file: 'Parikshit Singh Rathore.pdf' },
  { scholarNo: '002', name: 'YUVI JAISWAL', file: 'Yuvi Jaiswal.pdf' },
  { scholarNo: '012', name: 'AVIPSH MANDAL', file: 'Avipsh Mandal.pdf' },
  { scholarNo: '019', name: 'SAGAR PATEL', file: 'Sagar Patel.pdf' },
  { scholarNo: '020', name: 'SHRUTI PATEL', file: 'Shruti Patel.pdf' },
  { scholarNo: '008', name: 'AVI LAAD', file: 'Avi Laad.pdf' },
  { scholarNo: '029', name: 'AARVI LAAD', file: 'Aarvi Laad.pdf' },
  { scholarNo: '250', name: 'ATHARV GOYAL', file: 'Atharv Goyal.pdf' },
  { scholarNo: '026', name: 'DIVYANSH BAJPAI', file: 'Divyansh Bajpai.pdf' },
  { scholarNo: '065', name: 'VANSHIKA ANAND', file: 'Vanshika Anand.pdf' },
  { scholarNo: '052', name: 'RACHIT TUTEJA', file: 'Rachit Tuteja.pdf' },
  { scholarNo: '042', name: 'VARENYAM DONGRE', file: 'Varenyam Dongre.pdf' },
  { scholarNo: '071', name: 'JOHN SHRIVAS', file: 'John Shrivas.pdf' },
  { scholarNo: '066', name: 'DARSH ANDHAL', file: 'Darsh Andhal.pdf' },
  { scholarNo: '061', name: 'ABEER SHAH', file: 'Abeer Shah.pdf' },
  { scholarNo: '045', name: 'RAGHAV PATEL', file: 'Raghav Patel.pdf' },
  { scholarNo: '069', name: 'VEDANSH SONI', file: 'Vedansh Soni.pdf' },
  { scholarNo: '078', name: 'MOHAMMAD AMAN CHOUHAN', file: 'Mohammad Aman Chouhan.pdf' },
  { scholarNo: '089', name: 'AVANI', file: 'Avani.pdf' },
  { scholarNo: '077', name: 'AADARSH KHEDEKAR', file: 'Aadarsh Khedekar.pdf' },
  { scholarNo: '090', name: 'VAISHNAV', file: 'Vaishnav.pdf' },
  { scholarNo: '081', name: 'HARSH PARIHAR', file: 'Harsh Parihar.pdf' },
  { scholarNo: '082', name: 'KULDEEP PARIHAR', file: 'Kuldeep Parihar.pdf' },
  { scholarNo: '062', name: 'HUSAIN HASHIM SAIFEEL', file: 'Husain Hashim Saifeel.pdf' },
  { scholarNo: '059', name: 'ABHAY SINGH CHOUHAN', file: 'Abhay Singh Chouhan.pdf' },
  { scholarNo: '088', name: 'PRABHMAN SINGH SALUJA', file: 'Prabhman Singh Saluja.pdf' },
  { scholarNo: '079', name: 'PARTH PATEL', file: 'Parth Patel.pdf' },
  { scholarNo: '085', name: 'MOHAMMAD ALMAAZ ZINDRAN', file: 'Mohammad Almaaz Zindran.pdf' },
  { scholarNo: '087', name: 'SANJAM SINGH SALUJA', file: 'Sanjam Singh Saluja.pdf' },
  { scholarNo: '089', name: 'CHIRAG HEMWANI', file: 'Chirag Hemwani.pdf' },
  { scholarNo: '083', name: 'VANSH KUMAR LAAD', file: 'Vansh Kumar Laad.pdf' },
  { scholarNo: '094', name: 'VINAYAK PATEL', file: 'Vinayak Patel.pdf' },
  { scholarNo: '090', name: 'VAISHNAVI', file: 'Vaishnavi.pdf' },
  { scholarNo: '103', name: 'YASH JAIN', file: 'Yash Jain.pdf' },
  { scholarNo: '096', name: 'SAPEKSH GUPTA', file: 'Sapeksh Gupta.pdf' },
  { scholarNo: '033', name: 'LAVISH AGRAWAL', file: 'Lavish Agrawal.pdf' },
  { scholarNo: '032', name: 'ANAY GARGAVA', file: 'Anay Gargava.pdf' },
  { scholarNo: '095', name: 'MOUKTHIKA KESHNIYA', file: 'Moukthika Keshniya.pdf' },
  { scholarNo: '092', name: 'ARNAV SONI', file: 'Arnav Soni.pdf' },
  { scholarNo: '097', name: 'SAKSHAM SHARMA', file: 'Saksham Sharma.pdf' },
  { scholarNo: '091', name: 'AARNAV BHALSE', file: 'Aarnav Bhalse.pdf' },
  { scholarNo: '102', name: 'ARTH JAIN', file: 'Arth Jain.pdf' },
  { scholarNo: '100', name: 'KANISHK JAVERI', file: 'Kanishk Javeri.pdf' },
  { scholarNo: '105', name: 'RAGHAV DUBEY', file: 'Raghav Dubey.pdf' },
  { scholarNo: '108', name: 'DISHAN LAAD', file: 'Dishan Laad.pdf' },
  { scholarNo: '107', name: 'KHUSHBOO MOHNANI', file: 'Khushboo Mohnani.pdf' },
  { scholarNo: '111', name: 'RACHIT SINGH BHADAURIA', file: 'Rachit Singh Bhadauria.pdf' },
  { scholarNo: '117', name: 'SARANSH SINGH NIKUM', file: 'Saransh Singh Nikum.pdf' },
  { scholarNo: '112', name: 'VISHWARAJ SINGH CHOUHANA', file: 'Vishwaraj Singh Chouhana.pdf' },
  { scholarNo: '118', name: 'ATHARV MAHESHWARI', file: 'Atharv Maheshwari.pdf' },
  { scholarNo: '098', name: 'SRASHTI PARDESHI', file: 'Srashti Pardeshi.pdf' },
  { scholarNo: '110', name: 'ANSHUMAN PATEL', file: 'Anshuman Patel.pdf' },
  { scholarNo: '115', name: 'MARIYA MEDICALWALA', file: 'Mariya Medicalwala.pdf' },
  { scholarNo: '121', name: 'MAHI BANSAL', file: 'Mahi Bansal.pdf' },
  { scholarNo: '122', name: 'SARNA AHUJA', file: 'Sarna Ahuja.pdf' },
  { scholarNo: '099', name: 'HARSHIT VINOD FATWANI', file: 'Harshit Fatwani.pdf' },
  { scholarNo: '120', name: 'MANAN RATHORE', file: 'Manan Rathore.pdf' },
  { scholarNo: '119', name: 'RIDHIMA RAJPUT', file: 'Ridhima Rajput.pdf' },
  { scholarNo: '130', name: 'NIKUNJ AGRAWAL', file: 'Nikunj Agrawal.pdf' },
  { scholarNo: '149', name: 'AMAN PATEL', file: 'Aman Patel.pdf' },
  { scholarNo: '150', name: 'GARGEE CHOUHAN', file: 'Gargee Chouhan.pdf' },
  { scholarNo: '151', name: 'BHAVIK JAIN', file: 'Bhavik Jain.pdf' },
  { scholarNo: '135', name: 'SOMYA RATHORE', file: 'Somya Rathore.pdf' },
  { scholarNo: '141', name: 'PIYUSH PATEL', file: 'Piyush Patel.pdf' },
  { scholarNo: '129', name: 'PRACHI SHARMA', file: 'Prachi Sharma.pdf' },
  { scholarNo: '142', name: 'CHETAN PATEL', file: 'Chetan Patel.pdf' },
  { scholarNo: '144', name: 'PRINCE DOGNE', file: 'Prince Dogne.pdf' },
  { scholarNo: '143', name: 'PRAKHAR MAHESHWARI', file: 'Prakhar Maheshwari.pdf' },
  { scholarNo: '133', name: 'MAYUR KHEDEKAR', file: 'Mayur Khedekar.pdf' },
  { scholarNo: '148', name: 'SOHAM PATEL', file: 'Soham Patel.pdf' },
  { scholarNo: '152', name: 'KABIR PATEL', file: 'Kabir Patel.pdf' },
  { scholarNo: '127', name: 'VISHESH GANGRADE', file: 'Vishesh Gangrade.pdf' },
  { scholarNo: '136', name: 'RUDRAPRATAP SINGH RANAWAT', file: 'Rudrapratap Singh Ranawat.pdf' },
  { scholarNo: '128', name: 'YASH PATIDAR', file: 'Yash Patidar.pdf' },
  { scholarNo: '131', name: 'NIDHI PATEL', file: 'Nidhi Patel.pdf' },
  { scholarNo: '140', name: 'SONU PATEL', file: 'Sonu Patel.pdf' },
  { scholarNo: '132', name: 'VIVEK PATEL', file: 'Vivek Patel.pdf' },
  { scholarNo: '124', name: 'PAVAS BARVE', file: 'Pavas Barve.pdf' },
  { scholarNo: '139', name: 'SIYA SONI', file: 'Siya Soni.pdf' },
  { scholarNo: '134', name: 'ADITYA PATEL', file: 'Aditya Patel.pdf' },
  { scholarNo: '126', name: 'VINAY MANDLOI', file: 'Vinay Mandloi.pdf' },
  { scholarNo: '123', name: 'MRUTYUNJAY BHATT', file: 'Mrityunjay Bhatt.pdf' },
  { scholarNo: '137', name: 'PARTH AGARWAL', file: 'Parth Agrawal.pdf' },
  { scholarNo: '138', name: 'PRANJAL JAIN', file: 'Pranjal Jain.pdf' },
  { scholarNo: '147', name: 'AAROHI GANGRADEL', file: 'Aarohi Gangrade.pdf' },
  { scholarNo: '146', name: 'ADARSH PATEL', file: 'Adarsh Patel.pdf' },
  { scholarNo: '145', name: 'LAKSHYADEEP BHALROY', file: 'Lakshyadeep Bhalroy.pdf' }




];

const TC = () => {

  const renderRows = () => {
    const rows = [];
    for (let i = 0; i < tcList.length; i += 2) {
      const first = tcList[i];
      const second = tcList[i + 1];
      rows.push(
        <tr key={i}>
          <td align="center">{first.scholarNo}</td>
          <td><a href={`tc/${first.file}`}>{first.name}</a></td>
          <td><a href={`tc/${first.file}`}>VIEW</a></td>
          {second ? (
            <>
              <td align="center">{second.scholarNo}</td>
              <td><a href={`tc/${second.file}`}>{second.name}</a></td>
              <td><a href={`tc/${second.file}`}>VIEW</a></td>
            </>
          ) : (
            <>
              <td></td><td></td><td></td>
            </>
          )}
        </tr>
      );
    }
    return rows;
  };

  return (
    <>
      <Header />
      <div className="site-breadcrumb" style={{ backgroundImage: 'url(assets/img/breadcrumb/01.jpg)' }}>
        <div className="container">
          <h2 className="breadcrumb-title">TC DETAIL</h2>
          <ul className="breadcrumb-menu">
            <li><a href="Home">Home</a></li>
            <li className="active">TC DETAIL</li>
          </ul>
        </div>
      </div>
    <div className="team-area py-120">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 mx-auto">
            <div className="site-heading text-center">
              <h2><i className="far fa-book-open-reader"></i> TC DETAIL</h2>
            </div>
          </div>
        </div>
        <div className="row mt-4">
          <table className="table table-bordered w-100">
            <thead>
              <tr>
                <th>Scholar No.</th>
                <th>Name of Student</th>
                <th>TC VIEW</th>
                <th>Scholar No.</th>
                <th>Name of Student</th>
                <th>TC VIEW</th>
              </tr>
            </thead>
            <tbody>{renderRows()}</tbody>
          </table>
        </div>
      </div>
    </div>
    <Footer />
     </>
  );
};

export default TC;
