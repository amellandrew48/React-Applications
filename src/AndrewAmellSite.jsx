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

//functions here

function ImageCarousel() {
    {/*needs to be capitalized or react treats it as a built-in html tag*/
    }
    return (
        <div style={{display: 'block'}}>
            <Carousel>
                <Carousel.Item interval={5000}>
                    <img src={LinkedInHeadshot} alt="first image"
                         height={500}
                         width={500}/>
                </Carousel.Item>
                <Carousel.Item interval={5000}>
                    <img src={Gradeation} alt="second image"
                         height={500}
                         width={500}/>
                </Carousel.Item>
                <Carousel.Item interval={5000}>
                    <img src={MeAndDad} alt="third image"
                         height={500}
                         width={500}/>
                </Carousel.Item>
                <Carousel.Item interval={5000}>
                    <img src={MeAndDinkBug} alt="fourth image"
                         height={500}
                         width={500}/>
                </Carousel.Item>
                <Carousel.Item interval={5000}>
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
    return (<body className={styles.greenbackground}>
        <div1>
            <h1 className = {styles.andyh1} style={{marginRight: 30}}>Andrew Amell</h1>
            <small-grey-text>North Dakota State University - Class of 2024 | Software Developer</small-grey-text>
        </div1>
        <contain-horizontal>
            <contain-vertical>
                <div1 style={{height: 'stretch'}}>
                    <contain-vertical><h2 className={styles.andyh2}>About Me</h2>

                        {/* Figure out an actual bio to write out here I can't be bothered rn*/}

                        <p>Stuff about me goes here and lots of it just a ton of stuff just so much stuff in here like
                            its crazy holy -ifuhdsfyisgefohwoeugufheosg
                            fsdkfbodcnpiuedaboeobgakbfhjejhbc
                            nfjbsdkjasdhhkvejbkhav esdkhbk</p>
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
                        <contain-horizontal style={{justifyContent: 'left', marginLeft: 35, marginBottom: 20}}>
                            <a href={Resume}
                               target="_blank"> {/* Figure out an icon to put here maybe just like the default document icon*/}
                                My Resume
                            </a>
                        </contain-horizontal>
                        <h2>Contact Me:</h2>
                        <text style={{marginBottom: 20, marginLeft: 35}}>Phone: 612-578-0748</text>
                        <text style={{marginLeft: 35}}>Email: amellandrew48@gmail.com</text>

                    </contain-vertical>
                </div1>
            </contain-vertical>

        </contain-horizontal>

        </body>

    )
}

export default App;