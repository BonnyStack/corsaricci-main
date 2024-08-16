import Image from "next/image";
import TrumpSVG from "../../../public/footer/Trump.svg";
import bestPostOn from "../../../public/footer/Frame.svg";
import { FaSquareXTwitter } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { IoCloseCircleOutline } from "react-icons/io5";


export default function Footer() {
  const [openTermOfService, setToggleTermOfService] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  /* <div className="">
                  <p className="font-['Inter'] text-md text-center font-extrabold underline">
                    {" "}
                    Play responsably
                  </p>
                </div> */
  useEffect(() => {
    if(window.innerWidth < 1024){
      setIsMobile(true);
    }
  }, []);

  const toggleTermOfService = () => {
    setToggleTermOfService(prev => !prev);
  };

  return (
    <>
      {openTermOfService && (
        
        <div
          className="py-10 z-20 w-10/12 flex flex-col text-justify justify-center place-content-center  h-[80vh] fixed top-1/2 left-1/2 
                    transform -translate-x-1/2 -translate-y-1/2  bg-white shadow-md rounded-[5vh] ToS"
        >
          <div className="pl-20 pr-20 overflow-y-scroll scrollbar-w-2 scrollbar-track-gray-200 scrollbar-thumb-gray-500">
              <div onClick={toggleTermOfService}><IoCloseCircleOutline className="h-auto w-16 right-5 top-5 fixed cursor-pointer" /></div>
              <h1 className="text-[30px] font-extrabold mb-4">
                Terms Of Service
              </h1>
              <br />
              
              <h1 className="h1">1. ACCEPTANCE OF TERMS</h1>
              <br />

              <h2 className="h2">1.1 Agreement to Terms:</h2>
              <p>
                By accessing, browsing, or using the website located at
                www.corsaricci.com (referred to as the &quot;Website&quot;), you, the user,
                acknowledge and agree to the terms and conditions (referred to as
                &quot;Terms&quot;) outlined in this document. These Terms constitute a
                legally binding agreement between you and the Website.
              </p>
              <br />
              <h2 className="h2">1.2 Changes to Terms:</h2>
              <p>
                The Website reserves the right to update or modify these Terms at
                any time without prior notice. Your continued use of the Website
                after any such changes indicates your acceptance of the new Terms.
              </p>
              <br />
              <h2 className="h2">1.3 Scope:</h2>
              <p>
                These Terms govern your use of the Website and all services
                provided in connection with it. If you do not agree with any part
                of these Terms, you must discontinue your use of the Website.
              </p>
              <br />
              <h2 className="h2">1.4 Binding Agreement:</h2>
              <p>
                By using the Website, you represent and warrant that you have the
                legal capacity to enter into a binding contract in your
                jurisdiction and that you will abide by all the Terms set forth
                herein.
              </p>
              <br />

              <h1 className="h1">2. ELIGIBILITY & USER REPRESENTATIONS</h1>
              <br />
              <h2 className="h2">2.1 General Eligibility:</h2>
              <p>
                The Website is not intended for individuals under the age of 13.
                By using the Website, users affirm that they are at least 13 years
                old.
              </p>
              <br />
              <h2 className="h2">
                2.2 Age Requirement for Posting and Payments:
              </h2>
              <p>
                To post content or make any payment on Corsa Ricci, users must be
                at least 18 years old or have reached the legal age of contractual
                capacity in their respective jurisdiction. While users below this
                age may browse and access Corsa Ricci, they are prohibited from
                posting content or making payments.
              </p>
              <br />
              <h2 className="h2">
                2.3 User Representation for Posting and Payments:
              </h2>
              <p>
                By posting content or making a payment on Corsa Ricci, users
                affirmatively represent and warrant that they meet the above age
                requirements and are fully competent to enter into the terms,
                conditions, obligations, representations, and warranties set forth
                in these Terms of Service.
              </p>
              <br />
              <h2 className="h2">2. 4 Assumption of Risk for Underage Users:</h2>
              <p>
                Any individuals below the required age who post content or make
                payments on Corsa Ricci do so against the stated terms and at
                their own risk. Corsa Ricci assumes no liability for such actions.
              </p>
              <br />
              <h2 className="h2">
                2.5 Limitation of Liability for Underage Use:
              </h2>
              <p>
                Corsa Ricci explicitly disclaims all liabilities, losses, or
                damages arising from or related to the unauthorized use of the
                platform by individuals not meeting the age requirement for
                posting or making payments.
              </p>
              <br />
              <h1 className="h1">3. DESCRIPTION OF SERVICE</h1>
              <br />
              <h2 className="h2">3.1 Service Overview:</h2>
              <p>
                www.corsaricci.com (the &quot;Website&quot;) is an online platform allowing
                users to upload and display images in selected slots representing
                various American states and Countries. The Website provides a
                unique visual experience by showcasing user-submitted images in a
                structured country-by-country, state-by-state format.
              </p>
              <br />
              <h2 className="h2">3.2 Image Posting Process:</h2>
              <p>
                Users can post images on the Website by selecting a specific state
                from a provided list of American states or a country and then
                choosing a designated slot (either first, second, third or fourth)
                within that state or country’s page. The selection of the state or
                country and the specific slot can be made only before the image
                upload process. Each page displays four images at a time - each
                one occupying a slot.
              </p>
              <br />
              <h2 className="h2">3.3 Temporary Display of Content:</h2>
              <p>
                Users should understand that the display of their image is
                temporary. Once a new image is posted in the same slot of the same
                state or country, the previously displayed image will be replaced.
                The Website does not guarantee a minimum display time for any
                image.
              </p>
              <br />
              <h2 className="h2">3.4 Image Requirements:</h2>
              <p>
                Users must ensure that their images comply with the Website&apos;s
                content guidelines, which prohibit illicit or illegal content. All
                images are subject to review and approval by the Website before
                being posted.
              </p>
              <br />
              <h2 className="h2">3.5 Non-Exclusive License:</h2>
              <p>
                By posting an image, the user grants the Website a non-exclusive,
                worldwide, royalty-free license to display the image on the
                Website. This license extends to the use of the image for
                promotional purposes related to the Website.
              </p>
              <br />
              <h2 className="h2">3.6 User Responsibility:</h2>
              <p>
                The user is solely responsible for the image they upload,
                including ensuring they have the right to distribute the image and
                that the image does not infringe on any copyrights or other
                rights.
              </p>
              <br />

              <h1 className="h1">4. ACCESS</h1>
              <br />
              <h2 className="h2">4.1 Age Requirement:</h2>
              <p>
                In order to use the Website, you affirm that you are at least
                eighteen (18) year of age and/or over the age of majority in the
                jurisdiction you reside and from which you access the website
                where the age of majority is greater than eighteen (18) years of
                age. If you are under the age of 18 and/or under the age of
                majority in the jurisdiction you reside and from which you access
                the website, then you are not permitted to use the website.
              </p>
              <br />
              <h2 className="h2">4.2 Legal Capacity:</h2>
              <p>
                By using the Website, you affirm that you possess the legal
                capacity to enter into these Terms and to form a binding agreement
                under any applicable law.
              </p>
              <br />
              <h2 className="h2">4.3 Account Responsibility:</h2>
              <p>
                While the Website may not require traditional user accounts, any
                interactions or transactions made on the site are the
                responsibility of the user. Users must ensure that any information
                provided, including images and payment details, is accurate and
                lawful.
              </p>
              <br />
              <h2 className="h2">4.4 Compliance with Laws:</h2>
              <p className="text">
                You agree to use the Website in compliance with all applicable
                local, state, national, and international laws, rules, and
                regulations.
              </p>
              <br />
              <h1 className="h1">5. CONDUCT</h1>
              <br />
              <h2 className="h2">5.1 User-Submitted Content Responsibility:</h2>
              <p className="text">
                You acknowledge and agree that you are solely responsible for your
                own submissions (including images and any other content) and the
                consequences of posting, uploading, or making them available on
                www.corsaricci.com (the &quot;Website&quot;). This responsibility extends to
                ensuring that your submissions do not infringe upon the rights
                (including intellectual property rights) of others or violate any
                legal standards.
              </p>

              <h2 className="h2">5.2 Prohibited Content:</h2>
              <p className="text">
                <ul className="list-disc ">
                  You agree not to post, upload, publish, transmit, or make
                  available in any way on the Website any content that is:
                  <li className="liTerm">
                    Illegal, unlawful, harassing, harmful, threatening, abusive,
                    defamatory, obscene, libelous, invasive of privacy, including
                    but not limited to personal information, hateful, or racially
                    discriminatory.
                  </li>
                  <li className="liTerm">
                    Containing viruses or any other computer code, files, or
                    programs designed to interfere with the functionality of any
                    computer software or hardware or telecommunications equipment.
                  </li>
                  <li className="liTerm">
                    In violation of any applicable local, state, national, or
                    international law, or any regulations or laws having the force
                    of law where you reside and elsewhere, including but not
                    limited to laws relating to privacy, intellectual property,
                    and export control.
                  </li>
                  <li className="liTerm">
                    Depicting illegal activities, promoting physical harm or
                    injury against any group or individual, or promoting any act
                    of cruelty to animals.
                  </li>
                  <li className="liTerm">
                    In any way that exposes the Website to criminal or civil
                    liability.
                  </li>
                </ul>
              </p>

              <h2 className="h2">5.3 Respect for Privacy:</h2>
              <p className=" text">
                You agree to respect the privacy of others and not to publish
                images of people without their consent.
              </p>

              <h2 className="h2">5.4 Website&apos;s Rights:</h2>
              <p className="text">
                The Website reserves the right, in its sole and unfettered
                discretion, to determine what action shall be taken in response to
                any discovered or reported violation of these terms and
                conditions. This may include removing content, suspending posting
                privileges, or taking other appropriate actions.
              </p>

              <h2 className="h2">5.5 Moderation:</h2>
              <p className="text">
                Content moderation on the Website is conducted through server-side
                services (AWS) utilizing artificial intelligence to scan images
                before publication. However, this process is not 100% accurate,
                and errors in content moderation are possible.
              </p>

              <h2 className="h2">5.6 Reporting Mechanism:</h2>
              <p className="text">
                If you believe that any content on the Website violates these
                terms, please report it by contacting us through the &quot;Contact Us&quot;
                section on the main page. Reported content will be reviewed, and
                if found to be in violation of these terms, it will be removed.
              </p>

              <br />
              <h1 className="h1">6. INTELLECTUAL PROPERTY</h1>
              <br />

              <h2 className="h2">6.1 Ownership and Licensing:</h2>
              <p className="text">
                The Content on www.corsaricci.com, excluding User Submissions,
                such as text, scripts, graphics, music, videos, photos, sounds,
                trademarks, service marks, and logos, is owned by and/or licensed
                to Corsa Ricci. This is subject to copyright and other
                intellectual property rights under the laws of the jurisdiction in
                which Corsa Ricci operates and international conventions.
              </p>

              <h2 className="h2">6.2 Republishing on Media Platforms:</h2>
              <p className="text">
                The Content available on Corsa Ricci is provided solely for the
                purpose of republishing on social media or other media platforms
                for personal and non-commercial use. Any commercial use,
                reproduction, or distribution of the Content for monetary gain is
                strictly prohibited without the prior written consent of Corsa
                Ricci.
              </p>

              <h2 className="h2">6.3 Security Features: </h2>
              <p className="text">
                You agree not to disable, circumvent, or otherwise interfere with
                security-related features of Corsa Ricci or features that prevent
                or restrict the use or copying of any Content or enforce
                limitations on the use of the Corsa Ricci Website or the Content
                therein.
              </p>

              <h2 className="h2">6.4 Reserved Rights:</h2>
              <p className="text">
                Corsa Ricci reserves all rights not expressly granted in and to
                the Website and the Content.
              </p>

              <h2 className="h2">Notes:</h2>
              <p className="text">
                Republishing on Media Platforms: Clarifies that the Content is
                available only for republishing on social media or other media
                platforms for personal and non-commercial use, and prohibits any
                commercial use, reproduction, or distribution for monetary gain
                without prior written consent
              </p>
              <br />
              <h1 className="h1">7. USER SUBMISSIONS</h1>
              <br />
              <h2 className="h2">7.1 Ownership and Permissions:</h2>
              <p className="text">
                Users affirm that they own or possess the necessary licenses,
                rights, consents, and permissions for trademarks, copyrights, and
                proprietary rights in and to any and all User Submissions.
                Additionally, users commit not to post any material that depicts
                individuals under the age of 18, and they must confirm and
                maintain written documentation verifying the age of recognizable
                individuals in their images. Users also affirm that they have the
                written consent, releases, and/or permission of each identifiable
                individual person in the User Submission to use their name or
                likeness.
              </p>
              <h2 className="h2">7.2 Content Guidelines:</h2>
              <p className="text">
                Users must not submit material that is copyrighted, protected by
                trade secret, or otherwise subject to third party proprietary
                rights, including privacy and publicity rights, unless they are
                the owner of such rights or have permission from their rightful
                owner to post the material and to grant Corsa Ricci all of the
                license rights granted herein. Users must also avoid publishing
                falsehoods or misrepresentations that could damage Corsa Ricci or
                any third party. Additionally, users must not submit material that
                is obscene, illegal, unlawful, pornographic, adult, defamatory,
                libelous, harassing, hateful, racially
              </p>

              <h2 className="h2">7.3 Moderation and Enforcement:</h2>
              <p className="text">
                  Corsa Ricci reserves the right to refuse to publish, remove, or
                block access to any User Submission that is available via the
                Website or other Corsa Ricci network, mobile applications, or
                services at any time, for any reason, or for no reason at all,
                with or without notice. All contents submitted to Corsa Ricci&apos;s
                website and mobile applications are subject to prior moderation
                for validation and publication. Users are encouraged to report any
                inappropriate content through the &quot;Contact Us&quot; section, and Corsa
                Ricci may review and delete any User Submissions that, in its sole
                judgment, violate these Terms of Service or may be otherwise
                offensive or illegal.  
              </p>
              <h2 className="h2">7.4 Content Sharing: </h2>
              <p className="text">
                Users understand and acknowledge that Corsa Ricci may, at its sole
                discretion, have the right to refuse to publish, remove, or block
                access to any User Submission. Corsa Ricci further reserves the
                right to determine, at its discretion, on what basis a User
                Submission or an uploaded picture might be shared with other
                websites, considering factors such as rating, number of views,
                user reviews, etc. Corsa Ricci assumes no responsibility for
                monitoring the Corsa Ricci Services for inappropriate content or
                conduct but reserves the right to review and delete any User
                Submissions that, in its sole judgment, violate these Terms of
                Service or may be otherwise offensive or illegal. Users are solely
                responsible for the User Submissions that they make visible on the
                Website or to any third-party website via an embedded player
                provided by the Website or any other material or information that
                they transmit or share with other Users or unrelated third-parties
                via the Website.
              </p>

              <br />
              <h1 className="h1">8. POLICY </h1>
              <br />
              <p className="text">
                Corsa Ricci strictly adheres to a ZERO TOLERANCE policy concerning
                any illegal content. The following content, including but not
                limited to child pornography, bestiality, rape, torture, snuff,
                death, and/or any other form of obscene and/or illegal material,
                will not be tolerated by Corsa Ricci. Corsa Ricci unequivocally
                condemns child pornography and commits to cooperating fully with
                all governmental agencies in the pursuit of those involved in the
                production of child pornography.
              </p>

              <br />
              <h1 className="h1">9. PRICING </h1>
              <br />
              <p className="text">
                Corsa Ricci operates on a pricing model applicable only to users
                who decide to publish content on the platform. It&apos;s important to
                note that these prices are subject to change at the discretion and
                necessity of Corsa Ricci. Additionally, in the event Corsa Ricci
                terminates your rights to use the platform due to a breach of this
                Agreement, you shall not be entitled to a refund.
              </p>

              <br />
              <h1 className="h1">10. WARRANTIES </h1>
              <br />
              <p className="text">
                By participating in Corsa Ricci, you assert that you possess the
                necessary rights, authority, and power to enter into this
                Agreement and fulfill your obligations. As a user of Corsa Ricci,
                you are required to agree to the platform&apos;s privacy policy and any
                subsequent modifications. You acknowledge and consent to the
                technical processing and transmission of the website, including
                your submissions, over various networks. Additionally, you
                understand that other data collected and maintained by Corsa Ricci
                may be disclosed in accordance with the Corsa Ricci Privacy
                Policy.
              </p>

              <br />
              <h1 className="h1">11. WARRANTY DISCLAIMER</h1>
              <br />
              <h2 className="h2">11.1 YOUR SOLE RISK:</h2>
              <p className="text">
                Using the Corsa Ricci website is solely at your own risk. Corsa
                Ricci, its officers, directors, employees, and agents disclaim all
                warranties, express or implied, in connection with the website and
                your use thereof.
              </p>
              <h2 className="h2">11.2 NO GUARANTEE OF ACCURACY:</h2>
              <p className="text">
                Corsa Ricci makes no warranties or representations about the
                accuracy or completeness of the site&apos;s content or the content of
                any linked sites. Corsa Ricci assumes no liability for any errors,
                mistakes, or inaccuracies of content.
              </p>
              <h2 className="h2">11.3 LIMITATION OF LIABILITY:</h2>
              <p className="text">
                Corsa Ricci, its officers, directors, employees, and agents shall
                not be liable for any personal injury or property damage resulting
                from your access to and use of our website. This includes any
                unauthorized access to our secure servers and/or any personal or
                financial information stored therein.
              </p>
              <h2 className="h2">11.4 NO WARRANTY AGAINST INTERRUPTIONS:</h2>
              <p className="text">
                Corsa Ricci disclaims liability for any interruption or cessation
                of transmission to or from our website. This includes bugs,
                viruses, Trojan horses, or similar elements transmitted by any
                third party.
              </p>
              <h2 className="h2">
                11.5 NO ENDORSEMENT OF THIRD-PARTY PRODUCTS/SERVICES:
              </h2>
              <p className="text">
                Corsa Ricci does not warrant, endorse, guarantee, or assume
                responsibility for any product or service advertised or offered by
                a third party through the Corsa Ricci website. Corsa Ricci will
                not be responsible for monitoring transactions between you and
                third-party providers.
              </p>
              <h2 className="h2">11.6 USE YOUR BEST JUDGMENT:</h2>
              <p className="text">
                You should exercise caution and use your best judgment when
                purchasing a product or service through any medium or environment.
                The limitation of liability applies to the fullest extent
                permitted by law.
              </p>
              <h2 className="h2">11.7 RISK OF HARM OR DAMAGE:</h2>
              <p className="text">
                You acknowledge that Corsa Ricci shall not be liable for User
                Submissions or the defamatory, offensive, or illegal conduct of
                any third party. The risk of harm or damage from the foregoing
                rests entirely with you.
              </p>

              <br />
              <h1 className="h1">12. LIMITATION OF LIABILITY </h1>
              <br />
              <p className="text">
                In no event shall Corsa Ricci, its officers, directors, employees,
                or agents be liable to you for any direct, indirect, incidental,
                special, punitive, or consequential damages whatsoever resulting
                from any errors, mistakes, or inaccuracies of content; personal
                injury or property damage, of any nature whatsoever, resulting
                from your access to and use of our website; any unauthorized
                access to or use of our secure servers and/or any personal
                information and/or financial information stored therein; any
                interruption or cessation of transmission to or from our website;
                any bugs, viruses, Trojan horses, or the like, which may be
                transmitted to or through our website by any third party; and/or
                any errors or omissions in any content or for any loss or damage
                of any kind incurred as a result of your use of any content
                posted, emailed, transmitted, or otherwise made available via the
                Corsa Ricci website, whether based on warranty, contract, tort, or
                any other legal theory. The foregoing limitation of liability
                shall apply to the fullest extent permitted by law in the
                applicable jurisdiction. You specifically acknowledge that Corsa
                Ricci shall not be liable for user submissions or the defamatory,
                offensive, or illegal conduct of any third party, and that the
                risk of harm or damage from the foregoing rests entirely with you.
              </p>

              <br />
              <h1 className="h1">13. INDEMNITY</h1>
              <br />
              <p className="text">
                You agree to defend, indemnify, and hold harmless Corsa Ricci, its
                parent corporation, officers, directors, employees, and agents,
                from and against any and all claims, damages, obligations, losses,
                liabilities, costs, or debt, and expenses (including but not
                limited to attorney’s fees) arising from:
                <ul className="list-disc">
                  <li className="liTerm">
                    Your use of and access to the Corsa Ricci website.
                  </li>
                  <li className="liTerm">
                    Your use of and access to the Corsa Ricci website.
                  </li>
                  <li className="liTerm">
                    Your violation of any third-party right, including without
                    limitation any copyright, property, or privacy right
                  </li>
                  <li className="liTerm">
                    Any claim that one of your user submissions caused damage to a
                    third party.
                  </li>
                </ul>
                This defense and indemnification obligation will survive these
                Terms of Service and your use of the Corsa Ricci website. You
                affirm that you are either more than 18 years of age or an
                emancipated minor, or possess legal parental or guardian consent,
                and are fully able and competent to enter into the terms,
                conditions, obligations, affirmations, representations, and
                warranties set forth in these Terms of Service and to abide by and
                comply with these Terms and Conditions contained herein.
              </p>

              <br />
              <h1 className="h1">14. ASSIGNMENT</h1>
              <br />
              <p className="text">
                The Terms and Conditions contained herein and any rights and
                licenses granted hereunder may not be transferred or assigned by
                you but may be assigned by Corsa Ricci without restriction. If any
                term, clause, or provision of the agreement is held invalid or
                unenforceable by a court of competent jurisdiction, such
                invalidity shall not affect the validity or operation of any term,
                clause, or provision, and such invalid term, clause, or provision
                shall be deemed to be severed from this Agreement.
              </p>

              <br />
              <h1 className="h1">15. JURISDICTION</h1>
              <br />
              <p className="text">
                This Agreement shall be governed by and construed in accordance
                with the laws of Italy, without regard to conflicts of law
                principles. The sole and exclusive jurisdiction and venue for any
                action or proceeding arising out of or related to this Agreement
                shall be in an appropriate court located in Torino, Italy. You
                hereby submit to the jurisdiction and venue of said Courts. You
                consent to service of process in any legal proceeding.
              </p>
            </div>
          </div>
      )}
      {isMobile && (
        <div className="z-[10] py-3  bg-white">
        <div className="grid grid-rows-2 place-items-center w-full">
          <div className="flex w-full place-items-center justify-between">

              <Image className="lg:ml-10" src={TrumpSVG} alt="trump"></Image>

              {/* jsut display on desktop devices  */}
              <div className="">
                  <p className="vtextmin-2 text-center font-extrabold underline">
                    {" "}
                    Play responsibly
                  </p>
                </div>
          </div>
          
          <div className="flex px-2 place-items-center lg:col-span-3 gap-2 h-full text-center lg:justify-between text-xs text-bold items-center sm:text-sm lg:whitespace">
            <div className="">@2024-2025 Corsa Ricci</div>
            <div>|</div>
            <div
              className="cursor-pointer underline "
              onClick={toggleTermOfService}
            >
              Terms of service
            </div>
            <div>|</div>
            <div className="underline">Privacy Policy</div>
            <div>|</div>
            <div className="underline">
              <a href="mailto:orders@example.com">Contact us</a>
            </div>
          </div>
        </div>

      </div>
      )}

      {!isMobile && (
        <div className="z-[1] py-1 bg-white">
        <div className="grid grid-cols-5 place-items-center w-full h-full">
            <div className="flex w-full justify-around col-span-2 place-items-center">
              <Image className="lg:ml-10 w-[11vw]" src={TrumpSVG} alt="trump"></Image>

              {/* jsut display on desktop devices  */}
              <div className="">
                  <p className="text-2xl text-center font-extrabold underline">
                    {" "}
                    Play responsibly
                  </p>
                </div>
            </div>

            <div className="block w-fit">
                <a href="https://twitter.com/CorsaRicci" className="button" target="_blank">
                  <Image className="button" src={bestPostOn} alt="button"></Image>
                </a>
                {/* <FaSquareXTwitter size={16} /> */}
            </div>
          
            <div className="flex col-span-2 place-items-center gap-2 h-full text-center lg:justify-between text-[1/12] text-bold lg:whitespace text-nowrap pr-2">
              <div className="">@2024-2025 Corsa Ricci</div>
              <div>|</div>
              <div
                className="cursor-pointer underline "
                onClick={toggleTermOfService}
              >
                Terms of service
              </div>
              <div>|</div>
              <div className="underline">Privacy Policy</div>
              <div>|</div>
              <div className="underline">
                <a href="mailto:orders@example.com">Contact us</a>
              </div>
            </div>
        </div>

      </div>

      )}
    </>
  );
}
