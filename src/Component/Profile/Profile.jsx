
import './Profile.css'
import "bootstrap-icons/font/bootstrap-icons.css";
import profile_photo from '..//..//..//public/photo.png'

const Profile = () => {
  return (
    
    <div className='profilecard'>
       <div className="top"></div>
       <div className="bottom">
      <div className="profilearea">
        <img src={ profile_photo} alt="" />
        <h3 className='title'> ROJA  RAVICHANDRAN</h3>
        <h5>Full Stack Developer</h5>

        <h3>ABOUT</h3>
        <p className='description'> I’m a passionate aspiring Full-Stack Developer and <b>Computer Science graduate (2025)</b> , dedicated to creating user-friendly and efficient web applications that solve real-world problems. I’m skilled in HTML, CSS, and JavaScript for building clean front-end interfaces, and I’m actively strengthening my back-end development skills using Java.
 Actively mastering full-stack development through a Java Full-Stack course, focusing on front-end and back-end integration I’m open to Junior Developer or Trainee roles where I can contribute, collaborate, and continue growing in a real-world development environment.
 I’d love to connect with professionals, mentors, and like-minded peers to share knowledge and explore exciting opportunities in tech!.</p>
        <div>
      <h3>SKILLS</h3>
    <div className="skills">
        
        <div className="pro">HTML</div>
        <div className="pro">CSS</div>
        <div className="pro">JAVA SCRIPT</div>
        <div className="pro">JAVA </div>
        <div className="pro ">SQL</div>     
        <div className="pro sq">Problem solving</div>     
        <div className="pro sq">Time Management</div>     
        <div className="pro sq">Team Work</div>     
        
    </div>
    </div>
        <button>Contact me</button>
        <div class=" social-icons m-auto mt-3">
                    <a href="#insta" class="ms-2 prop fs-2"><i class="bi bi-instagram"></i></a>
                    <a href="#fb" class="ms-2 prop fs-2"><i class="bi bi-facebook"></i></a>
                    <a href="#lk" class="ms-2 prop fs-2"><i class="bi bi-linkedin"></i></a>
                    <a href="#git" class="ms-2 prop fs-2"><i class="bi bi-github"></i></a>
                    <a href="email" class="ms-2 prop fs-2"><i class="bi bi-envelope"></i></a>
                    
                </div>
      </div>
      </div>
    </div>

  )
}

export default Profile
