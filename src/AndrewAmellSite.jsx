import Githublogo from './assets/Githublogo.svg'
import Linkedinlogo from './assets/LinkedIn_icon.svg'
import Gradeation from "./assets/Gradeation.jpg"
import LinkedInHeadshot from "./assets/LinkedInHeadshot.jpg"
import DinkBugShoulder from "./assets/DinkBugShoulder.jpg"
import MeAndDad from "./assets/Me+Dad.jpg"
import MeAndDinkBug from "./assets/Me+Dinkbug.jpg"
import Resume from "./assets/Andrew Amell Resume.docx (4).pdf"
import Carousel from 'react-bootstrap/Carousel'
import 'bootstrap/dist/css/bootstrap.min.css'
import "./App.css"
import styles from './AndyStyles.module.css'
import mailicon from './assets/mailicon.png'
import phoneicon from './assets/phoneicon.png'
import documenticon from './assets/documenticon.png'
import "./global.css"

//functions here

function ImageCarousel() {
    {/*needs to be capitalized or react treats it as a built-in html tag*/
    }
    return (
        <div style={{display: 'block'}}>
            <Carousel>
                <Carousel.Item interval={10000}>
                    <img src={Gradeation} alt="first image"
                         height={500}
                         width={500}/>
                </Carousel.Item>
                <Carousel.Item interval={10000}>
                    <img src={LinkedInHeadshot} alt="second image"
                         height={500}
                         width={500}/>
                </Carousel.Item>
                <Carousel.Item interval={10000}>
                    <img src={MeAndDad} alt="third image"
                         height={500}
                         width={500}/>
                </Carousel.Item>
                <Carousel.Item interval={10000}>
                    <img src={MeAndDinkBug} alt="fourth image"
                         height={500}
                         width={500}/>
                </Carousel.Item>
                <Carousel.Item interval={10000}>
                    <img src={DinkBugShoulder} alt="fifth image"
                         height={500}
                         width={500}/>
                </Carousel.Item>
            </Carousel>
        </div>
    );
}

//main function

function App() {
    return (<body className={styles.greenbackground} style={{marginLeft: 0, marginRight: 0}}>
            <div1
                style={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                <h1 className={styles.andyh1} style={{marginLeft: 40}}>Andrew Amell</h1>
                <small-grey-text style={{marginRight: 60}}>North Dakota State University - Class of 2024 | Software
                    Developer
                </small-grey-text>
            </div1>
            <contain-horizontal>
                <contain-vertical>
                    <div1 style={{height: 'stretch'}}>
                        <contain-vertical style={{alignContent: 'center'}}><h2 className={styles.andyh2}
                                                                               style={{alignSelf: 'center',}}>About
                            Me</h2>

                            {/* Figure out an actual bio to write out here I can't be bothered rn*/}

                            <p>My name is Andrew Amell and I am a software developer currently living in Fargo, North
                                Dakota. I grew up in Richfield, Minnesota, where I developed my curiosity, interests,
                                and
                                problem-solving skills by participating in Robotics, Quiz Bowl and trading card
                                games.</p>

                            <p>I graduated from North Dakota State University in 2024 with a Bachelor's degree in
                                Computer
                                Science. I focused my studies on software development and I especially clicked with
                                front-end development. My classwork allowed me to develop a number of real-world
                                projects,
                                including an online streaming site and a mapping application for Scheels.</p>

                            <p>Since graduating, I have worked in software development, implementing UI/UX designs into
                                an
                                enterprise-focused application. I have also been working on personal projects,
                                continuing to
                                hone my skills and learn new things. I am proficient in React.js, Java, Python, Kotlin,
                                and PostgreSQL and
                                I'm currently working on developing more skill in React.</p>

                            <p>When I'm not coding, I love going to concerts featuring local independent bands, going to
                                movies, or playing trivia and video games. My best buddy is my cat, Stinkbug. He's
                                not a very helpful co-worker, but he loves to keep me entertained. </p>
                        </contain-vertical>

                    </div1>
                </contain-vertical>


                <contain-vertical>
                    <div1> {/* Eventual goal is to get this to be like a scrolling picture wheel thing*/}
                        <ImageCarousel/>
                    </div1>


                    <div1>
                        <contain-vertical>
                            <h2>My Links</h2>
                            <contain-horizontal style={{justifyContent: 'left', marginBottom: 20}}>
                                <img src={Linkedinlogo} alt="LinkedIn logo"
                                     width={20}
                                     height={20}
                                     style={{marginRight: 15}}/>
                                <a href="https://www.linkedin.com/in/andrew-amell-2267b9421/" target="_blank">
                                    Follow me on LinkedIn
                                </a></contain-horizontal>
                            <contain-horizontal style={{justifyContent: 'left', marginBottom: 20}}>
                                <img src={Githublogo} alt="Github logo"
                                     width={20}
                                     height={20}
                                     style={{marginRight: 15}}/>
                                <a href="https://github.com/amellandrew48" target={"_blank"}>
                                    Follow me on Github
                                </a>
                            </contain-horizontal>
                            <contain-horizontal style={{justifyContent: 'left', marginBottom: 20}}>
                                <img src={documenticon} alt="document icon"
                                     width={20}
                                     height={20}
                                     style={{marginRight: 15}}/>
                                <a href={Resume}
                                   target="_blank"> {/* Figure out an icon to put here maybe just like the default document icon*/}
                                    My Resume
                                </a>
                            </contain-horizontal>
                            <h2>Contact Me:</h2>
                            <contain-horizontal style={{justifyContent: 'left'}}>
                                <img src={phoneicon} alt="Phone icon"
                                     width={20}
                                     height={20}
                                     style={{marginRight: 15}}/>
                                <text style={{marginBottom: 20}}>Phone: 612-578-0748</text>
                            </contain-horizontal>
                            <contain-horizontal style={{justifyContent: 'left'}}>
                                <img src={mailicon} alt="mail icon"
                                     width={20}
                                     height={20}
                                     style={{marginRight: 15}}/>
                                <text>Email: amellandrew48@gmail.com</text>
                            </contain-horizontal>

                        </contain-vertical>
                    </div1>
                </contain-vertical>

            </contain-horizontal>

        </body>

    )
}

export default App;