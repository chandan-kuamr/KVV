import React from 'react'
import Footer from './Footer'

const FAQs = () => {
  return (
    <>
      <div className='header'>
        <h1 style={{ position: 'absolute', bottom: '10px', left: '30px', color: 'grey', fontSize: '50px' }}> FAQs</h1>
      </div>


      <div className='container' >

        <div>
          <h1 style={{ marginTop: '50px', fontWeight: 600, color: 'grey', fontSize: '24px' }}>Frequently Asked Questions</h1>
        </div>

        <div className='list'>

          <ol>
            <li  >
              ಸದಸ್ಯತ್ವ ಶುಲ್ಕ ವಾರ್ಷಿಕವೇ?<br />ಹೌದು, ಸದಸ್ಯತ್ವ ಶುಲ್ಕವನ್ನು ವಾರ್ಷಿಕವಾಗಿ ಪಾವತಿಸಬೇಕು.
            </li> <br />

            <li >
              ಬೇರೆ ಯಾವುದೇ ಶುಲ್ಕಗಳು ಅನ್ವಯವಾಗುತ್ತವೆಯೇ?<br />ವಾರದ ಸಭೆ ಶುಲ್ಕವನ್ನು ಕಡ್ಡಾಯವಾಗಿ ಪಾವತಿಸಬೇಕಾಗುತ್ತದೆ ಮತ್ತು ಸಾಮಾಜಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ಸಮಾವೇಶಗಳು, ತರಬೇತಿಗಳು ಮುಂತಾದ ಕಡ್ಡಾಯವಲ್ಲದ <br />ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಶುಲ್ಕವಿರುತ್ತದೆ.
            </li> <br />

            <li >
              ವೇದಿಕೆಯ ಹಾಜರಾತಿ ನೀತಿ ಏನು?<br />
              ಜನವರಿಯಿಂದ ಜೂನ್ ಅಥವಾ ಜುಲೈನಿಂದ ಡಿಸೆಂಬರ್ ವರೆಗಿನ 6 ತಿಂಗಳ ಅವಧಿಯಲ್ಲಿ ನೀವು ಗರಿಷ್ಠ 5 ರಜೆಗಳನ್ನು (3 ಮಾಹಿತಿ ಇಲ್ಲದೆ ಮತ್ತು 2 ಪೂರ್ವ ಸೂಚನೆಯೊಂದಿಗೆ) ಪಡೆಯಬಹುದು.
            </li> <br />

            <li>
              ನಾನು ಸಭೆಗೆ ಹಾಜರಾಗದಿದ್ದರೆ ವಾರದ ಸಭೆ ಶುಲ್ಕವನ್ನು ಪಾವತಿಸಬೇಕೇ? <br />
              ವಾರದ ಸಭೆ ಶುಲ್ಕ ಕಡ್ಡಾಯವಾಗಿದೆ ಮತ್ತು ಗೈರುಹಾಜರಾಗಿದ್ದರೂ ಸಹ ಪಾವತಿಸಬೇಕಾಗುತ್ತದೆ.
            </li> <br />

            <li>
              ನನ್ನ ಪರವಾಗಿ ಬೇರೆಯವರನ್ನು ಕಳುಹಿಸಬಹುದೇ? ಅದನ್ನು ಗೈರುಹಾಜರಿ ಎಂದು ಗುರುತಿಸಲಾಗುತ್ತದೆಯೇ? <br />
              ಹೌದು, ಸಭೆಗೆ ಬದಲಿ ವ್ಯಕ್ತಿಯನ್ನು ಕಳುಹಿಸಬಹುದು ಆದರೆ ಅದು ವೇದಿಕೆಯಲ್ಲಿ ಆಯಾ ವ್ಯವಹಾರವನ್ನು ಸರಿಯಾಗಿ ಪ್ರತಿನಿಧಿಸುವ ವ್ಯಕ್ತಿಯಾಗಿರಬೇಕು. ಪರ್ಯಾಯ ವ್ಯಕ್ತಿಯನ್ನು ಗೈರುಹಾಜರಿ ಎಂದು ಗುರುತಿಸಲಾಗುವುದಿಲ್ಲ.
            </li> <br />


            <li>
              ವೈದ್ಯಕೀಯ ರಜೆಗೆ ಅವಕಾಶವಿದೆಯೇ? ಅದನ್ನು ಗೈರುಹಾಜರಿ ಎಂದು ಗುರುತಿಸಲಾಗುತ್ತದೆಯೇ? <br />
              ಹೌದು, ವೈದ್ಯಕೀಯ ರಜೆ ಪಡೆಯಬಹುದು ಆದರೆ ಅದನ್ನು ನಿಜವಾದ ದಾಖಲೆಗಳೊಂದಿಗೆ ದೃಢೀಕರಿಸಬೇಕು. ವೈದ್ಯಕೀಯ ರಜೆಯನ್ನು ಗೈರುಹಾಜರಿ ಎಂದು ಗುರುತಿಸಲಾಗುವುದಿಲ್ಲ.

            </li> <br />

            <li>
              ಸಭೆಗಳು ಎಷ್ಟು ಬಾರಿ ನಡೆಯುತ್ತವೆ ಮತ್ತು ಸಭೆಗಳು ಆನ್‌ಲೈನ್ನಲ್ಲಿವೆಯೇ ಅಥವಾ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿವೆಯೇ? <br />
              ಸಭೆಗಳು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದು, ವಾರಕ್ಕೊಮ್ಮೆ ನಡೆಸಲಾಗುವುದು.
            </li> <br />

            <li>
              ಎಲ್ಲಾ ಸದಸ್ಯರಿಗೆ ವ್ಯವಹಾರ ಸೃಷ್ಟಿಯಾಗುತ್ತದೆ ಎಂಬ ಖಾತರಿ ಇದೆಯೇ? <br />
              ಇಲ್ಲ, ವೇದಿಕೆಯಿಂದ ಪಡೆಯಬಹುದಾದ ವ್ಯವಹಾರದ ಬಗ್ಗೆ ಯಾವುದೇ ಗ್ಯಾರಂಟಿ ನೀಡಲಾಗುವುದಿಲ್ಲ.

            </li> <br />

            <li>
              ವೇದಿಕೆಗೆ ಸದಸ್ಯತ್ವವನ್ನು ನಿರಾಕರಿಸುವ, ಕೊನೆಗೊಳಿಸುವ ಅಥವಾ ನವೀಕರಿಸದಿರುವ ಹಕ್ಕನ್ನು ವೇದಿಕೆ ಹೊಂದಿದೆಯೇ? <br />
              ಹೌದು, ಸದಸ್ಯರಿಗೆ ಯಾವುದೇ ಲಿಖಿತ ಸಂವಹನವಿಲ್ಲದೆಯೇ ವೇದಿಕೆಯು ಸದಸ್ಯತ್ವವನ್ನು ನೀಡದಿರಲು ಅಥವಾ ಯಾವುದೇ ಸದಸ್ಯರು/ವ್ಯಾಪಾರ ಮಾಲೀಕರ ಸದಸ್ಯತ್ವವನ್ನು ನಿಲ್ಲಿಸಲು ಅಥವಾ ನವೀಕರಿಸದಿರಲು ನಿರ್ಧರಿಸಬಹುದು. ಈ ವಿಷಯದಲ್ಲಿ ಸಂಸ್ಥಾಪಕರ ನಿರ್ಧಾರವು ಅಂತಿಮವಾಗಿರತಕ್ಕದ್ದು.

            </li> <br />

            <li>

              ಸದಸ್ಯರು ತಂಡವನ್ನು ಬದಲಾಯಿಸಬಹುದೇ? <br />
              ಸದಸ್ಯತ್ವ ನವೀಕರಣದ ಸಮಯದಲ್ಲಿ ಮಾತ್ರ ಸದಸ್ಯರಿಗೆ ತಂಡವನ್ನು ಬದಲಾಯಿಸಲು ಅವಕಾಶವಿದೆ, ಹೊಸ ತಂಡವು ಆ ನಿರ್ದಿಷ್ಟ ವ್ಯವಹಾರ ವರ್ಗಕ್ಕೆ ಖಾಲಿ ಹುದ್ದೆಯನ್ನು ಹೊಂದಿದ್ದರೆ ಮಾತ್ರ.
            </li> <br />

            <li>ಸದಸ್ಯರು ಇತರ ತಂಡಗಳಿಗೆ ಭೇಟಿ ನೀಡಬಹುದೇ? <br />
              ಸದಸ್ಯರು ಇತರ ತಂಡಗಳಿಗೆ ಭೇಟಿ ನೀಡಬಹುದಾದದ್ದು ಅವರ ವ್ಯಾಪಾರ ವರ್ಗವು ಆ ಅಧ್ಯಾಯದಲ್ಲಿ ತೆರೆದಿದ್ದರೆ ಮತ್ತು ಆ ಅಧ್ಯಾಯದ ಪೋಷಕರಿಗೆ ತಿಳಿಸಿದ ನಂತರವೇ.</li>
          </ol>
        </div>


        <div className='list'>
          <ol>

            <li>
              Is the membership fees annual? <br />
              Yes, the membership fees is payable annually.
            </li> <br />
            <li>
              Are there any other charges applicable?  <br />
              There are mandatory weekly meeting charges and there might be some optional charges for social events, conclaves, trainings etc
            </li><br />

            <li>
              What is the Attendance Policy of the forum? <br />
You can avail a maximum of 5 leaves (3 without informing and 2 with prior intimation) in a 6-month term of January to June OR July to December.

              </li> <br />
              <li>
                Do I need to pay the weekly meeting fees in case I am not attending the meeting? <br />
Weekly meeting fees is mandatory and HAS to be paid even in case of absence.
              </li> <br />

              <li>Can I send someone else on my behalf? Will it be marked absent? <br />
Yes, a substitute can be sent for the meeting but it has to be someone who can properly represent the respective business in the forum. Substitution will not be marked as absent.</li> <br />

<li>Is Medical Leave allowed? Will it be marked as absent? <br />
Yes, a Medical Leave can be availed but it has to be supported with Genuine documents & records. Medical Leave will not be marked as absen</li> <br />

<li>
  IWhat is the frequency of the meetings and are they Online or Offline ? <br />
The meetings are offline and will be conducted weekly.
</li> <br />

<li>
  Is there a guarantee that business would be generated for all the members? <br />
No, there is no guarantee given on the business that can be fetched from the platform.
</li> <br />

<li>Does the platform have the right to refuse, terminate or not renew a membership to the forum?<br />
Yes, the platform can decide not to offer a membership or can discontinue or not renew the membership of any member/business owner without any written communication to the member. The decision of the Founder remains Final on this matter.
</li> <br />

<li>
 Can a member change the Chapter? <br />
A member is allowed to change the chapter only during the renewal of membership, only if the new chapter has a vacancy for that particular business category. During the shifting of the chapter, the renewal fees of membership would be higher.
</li><br />


<li>
  can members visit other chapters? <br />
Members can visit other chapters only if their business category is open in that chapter and only after informing the Poshakaru of that Chapter.
</li>
 </ol>
</div>


  </div>

  <Footer></Footer>
    </>
  )
}

export default FAQs