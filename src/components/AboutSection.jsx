import { Briefcase, Code, GraduationCapIcon, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Passionate Web Developer & AI Enthusiast
            </h3>

            <p className="text-muted-foreground">
              With over 7 years of experience in web development, I specialize
              in creating responsive, accessible, and performant web
              applications using modern technologies.
            </p>

            <p className="text-muted-foreground">
            I enjoy solving difficult problems in a simple and effective way. I keep learning new technologies and skills to stay up-to-date in web development
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get In Touch
              </a>

              <a
                href=""
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg"> Fullstack Web Development</h4>
                  <p className="text-muted-foreground">
                  Certified Full-Stack Developer with 7 years of experience in designing and building responsive websites and web applications. Skilled in modern frameworks and technologies, I specialize in creating scalable, user-friendly solutions that meet client needs. Experienced in both front-end and back-end development, I ensure seamless integration and high-performance applications.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">AI & Machine Learning Enthusiast
                  </h4>
                  <p className="text-muted-foreground">
                  I am a AWS certified Machine Learning Associate with a passion for exploring AI technologies. I enjoy experimenting with machine learning models, understanding data patterns, and applying AI to solve real-world problems. As an AI enthusiast, I stay curious and continuously learn to push the boundaries of what intelligent systems can achieve.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Project Management(PMP)</h4>
                  <p className="text-muted-foreground">
                  Certified in Project Management(PMP), I specialize in leading projects from conception to completion using Agile methodologies. I focus on delivering results efficiently, managing teams effectively, and ensuring project goals are met on time and within budget.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <GraduationCapIcon className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Education</h4>
                  <p className="text-muted-foreground">
                  Bachelors in Electronics and Communication Engineering - JNTUK, 2014. <br />
                  Masters in computer science - Silicon Valley University, 2016.<br>
                  </br>Masters in Information technology - University of the Cumberlands, 2019.
                
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
