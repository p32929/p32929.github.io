import { ICombinedInformation, IDirectMessageItem, IInitialInformation, ITitledListItem } from "./Models";

class DynamicValues {
    static initialInformation: IInitialInformation = {
        "name": "Fayaz Bin Salam",
        "occupation": "Software Engineer"
    }

    static directMessageItems: Array<IDirectMessageItem> = [
        {
            "name": "WhatsApp",
            "link": "https://api.whatsapp.com/send?phone=8801796306262"
        },
        {
            "name": "Messenger",
            "link": "https://m.me/p32929"
        },
        {
            "name": "Telegram",
            "link": "https://t.me/p32929"
        }
    ]

    static about: Array<ITitledListItem> = [
        {
            "text": "Information",
            "shouldNotSort": true,
            "arr": [
                {
                    "title": "Name",
                    "desc": "Fayaz Bin Salam",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953571/p32929-Portfolio/chufrwqzjrtg4wwz4lrd.png"
                },
                {
                    "title": "Work Experience",
                    "desc": "7+ years",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953572/p32929-Portfolio/bepae72wn18shyahhkca.png"
                },
                {
                    "title": "Languages",
                    "desc": "Bengali, English, Hindi, Urdu, Chittagonian etc",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953574/p32929-Portfolio/tswribsgjemmslasuxw7.png"
                },
                {
                    "title": "Nationality",
                    "desc": "Bangladeshi",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953575/p32929-Portfolio/k8pse5mmxiiglanedpog.png"
                },
                {
                    "title": "Resume",
                    "desc": "Click the link icon to view/download",
                    "link": "https://docs.google.com/document/d/1vRgTCQ-UvzjGXK7s-TR5VpmjHZ7OmSmOs5G69znPhqA/edit?usp=sharing",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953577/p32929-Portfolio/cjkffhoebfussfss6dfu.png"
                }
            ]
        },
        {
            "text": "Experiences",
            "arr": [
                {
                    "title": "Herogram FZ LLC",
                    "desc": "Senior Full Stack Developer",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953578/p32929-Portfolio/cs4x2kkz9sduezruugf2.png"
                },
                {
                    "title": "Aqary International Group",
                    "desc": "Golang Developer",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953579/p32929-Portfolio/mvizmswmm0fzgopkttvy.png"
                },
                {
                    "title": "Horizon Group of Companies",
                    "desc": "Front End Developer",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953580/p32929-Portfolio/q379aj6rnbbtxb5qhqw3.png"
                },
                {
                    "title": "6sense Bangladesh",
                    "desc": "Full Stack Developer",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953580/p32929-Portfolio/yawzshufwghewxkyueyy.png"
                },
                {
                    "title": "Rich Information Technology",
                    "desc": "Lead Software Engineer",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953581/p32929-Portfolio/uwv9ehlvufzzm30lxofk.png"
                },
                {
                    "title": "Fiverr",
                    "desc": "Freelance Software Engineer",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953582/p32929-Portfolio/bpx91alvrsjyiy481ews.svg"
                },
                {
                    "title": "Upwork",
                    "desc": "Freelance Software Engineer",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953583/p32929-Portfolio/qekggjek0ctwrwojolwi.svg"
                }
            ]
        }
    ]

    static skills: Array<ITitledListItem> = [
        {
            "text": "Programming / Markup Languages",
            "arr": [
                {
                    "title": "C",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759969644/p32929-Portfolio/206ed1c3-3784-49ee-8416-1d288129d22e.png"
                },
                {
                    "title": "C++",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759969669/p32929-Portfolio/489c66c3-bef9-4ca3-9952-62767aa0df02.png"
                },
                {
                    "title": "Java",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953587/p32929-Portfolio/hd8ozmjzjfuydoqkqqev.svg"
                },
                {
                    "title": "Python",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953589/p32929-Portfolio/h0roulz5js2bb0jpu64q.svg"
                },
                {
                    "title": "JavaScript",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953590/p32929-Portfolio/o3krjgncumhsdbxwfune.svg"
                },
                {
                    "title": "Rust",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953592/p32929-Portfolio/q1ss4hvqbnrwpmxsdtpb.svg"
                },
                {
                    "title": "HTML",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953596/p32929-Portfolio/whtwspebxmfujivtjuua.svg"
                },
                {
                    "title": "CSS",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759969709/p32929-Portfolio/1dfbec4d-cfa7-451e-986f-4caa30f18d2d.png"
                },
                {
                    "title": "TypeScript",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953598/p32929-Portfolio/eyh3lv06wgas3qjobi6x.svg"
                },
                {
                    "title": "Kotlin",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953600/p32929-Portfolio/v3xdgscvqrwcrdgbbugd.svg"
                },
                {
                    "title": "Dart",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953602/p32929-Portfolio/iuuhudpznu2j7kr7xvxa.svg"
                },
                {
                    "title": "Go",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953603/p32929-Portfolio/bilmmrw0tpxu8j3lmbyw.svg"
                }
            ]
        },
        {
            "text": "Databases",
            "arr": [
                {
                    "title": "MongoDB",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953605/p32929-Portfolio/p9birvohebjyqv2eecvf.png"
                },
                {
                    "title": "SQL",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953606/p32929-Portfolio/epp2pl6vowcfei846tfc.png"
                },
                {
                    "title": "DynamoDB",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953606/p32929-Portfolio/yscrfap7fpqriotk90uf.svg"
                },
                {
                    "title": "PostgreSQL",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953608/p32929-Portfolio/bgf4nbbkwasumtauhlbv.png"
                }
            ]
        },
        {
            "text": "UI Component Libraries",
            "arr": [
                {
                    "title": "Ant Design",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953610/p32929-Portfolio/lkwm8cenfbi1ioy0he8r.svg"
                },
                {
                    "title": "Material-UI",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953612/p32929-Portfolio/nlebn5gagcr3vfzmmh8i.png"
                },
                {
                    "title": "Shadcn",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953612/p32929-Portfolio/qiop0otyzwprk7cweiaz.png"
                },
                {
                    "title": "Tailwind CSS",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953613/p32929-Portfolio/ovoutjmpxhdkgijyaeli.png"
                },
                {
                    "title": "Bootstrap",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953613/p32929-Portfolio/y6xdd2jysfymyjgwzzve.png"
                }
            ]
        },
        {
            "text": "Libraries / Frameworks / Techs",
            "arr": [
                {
                    "title": "Prisma",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953614/p32929-Portfolio/c42xajmv8ylqogwz1sjy.svg"
                },
                {
                    "title": "Android App Development",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953615/p32929-Portfolio/yxtx7gpfmkz9xgk0uy3x.svg"
                },
                {
                    "title": "NodeJS",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953617/p32929-Portfolio/ejwr11crurxntw750zgu.svg"
                },
                {
                    "title": "ExpressJS",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953619/p32929-Portfolio/vgwgdvtikwd8t5cv2yio.png"
                },
                {
                    "title": "ReactJS",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953619/p32929-Portfolio/dbiycpmd04a9s9ys3xcx.svg"
                },
                {
                    "title": "Redux",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953621/p32929-Portfolio/gp6aagxku4wnnpiyota0.png"
                },
                {
                    "title": "React Native",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953622/p32929-Portfolio/rpwcmudpbkr7g1ginbf6.svg"
                },
                {
                    "title": "ElectronJS",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953625/p32929-Portfolio/tq89gdksitxcmczcixvj.svg"
                },
                {
                    "title": "Angular2+",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953626/p32929-Portfolio/mguamqc5bfpgazzb5oqi.svg"
                },
                {
                    "title": "Mongoose",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953629/p32929-Portfolio/el2vqmspjkb74gsfsr9e.png"
                },
                {
                    "title": "NextJS",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953629/p32929-Portfolio/z0zzl2jp64dejhctlpdi.png"
                },
                {
                    "title": "OpenCV",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953630/p32929-Portfolio/gy0hx6sbgc7qhxduw3f7.svg"
                },
                {
                    "title": "Firebase",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953633/p32929-Portfolio/sgcssbhn1rfakaz7n0ic.svg"
                },
                {
                    "title": "Flutter",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953634/p32929-Portfolio/x66men55ipl6cdufxt3y.svg"
                },
                {
                    "title": "Beautiful soup",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953636/p32929-Portfolio/kkvzhzbke81ej63mkhj0.png"
                },
                {
                    "title": "Numpy",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953637/p32929-Portfolio/zl3miemouws8dkpp1uqf.svg"
                },
                {
                    "title": "Tauri",
                    "logo": "https://raw.githubusercontent.com/tauri-apps/tauri/HEAD/app-icon.png"
                },
                {
                    "title": "VueJS",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953640/p32929-Portfolio/bssnbztszbrfk9fwdf2f.png"
                },
                {
                    "title": "Pandas",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953641/p32929-Portfolio/hc2rzdxthrbex1hs8wzx.svg"
                },
                {
                    "title": "Matplotlib",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953643/p32929-Portfolio/cnarwzgxfgbihjtuzvey.png"
                },
                {
                    "title": "Socket.io",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953644/p32929-Portfolio/zwzz8bv4en6ypc0j7glv.svg"
                },
                {
                    "title": "Flask",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953646/p32929-Portfolio/awyubdywgh3vn8bgjk8r.png"
                },
                {
                    "title": "Docker",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953646/p32929-Portfolio/ysh20kbwleolpebnnwxl.png"
                },
                {
                    "title": "Git",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953647/p32929-Portfolio/cgk7kfiebwkrey0lxl4q.svg"
                },
                {
                    "title": "Expo",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953648/p32929-Portfolio/rs5rv5nnedircwjo0ids.svg"
                },
                {
                    "title": "NgInx",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953654/p32929-Portfolio/a3orvq35ramzg43vnso4.svg"
                },
                {
                    "title": "NestJS",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953656/p32929-Portfolio/vi0fgvg9ievvpbicggro.svg"
                }
            ]
        },
        {
            "text": "Others",
            "arr": [
                {
                    "title": "Vim",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953657/p32929-Portfolio/ctrzd4aae94zyb1nh967.png"
                },
                {
                    "title": "Android Studio",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953658/p32929-Portfolio/woszrlkj2ul7olwoeih0.png"
                },
                {
                    "title": "VS Code",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953659/p32929-Portfolio/rsoh5gyyufpefmpoffj9.png"
                },
                {
                    "title": "Jira",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953660/p32929-Portfolio/wxheiytt3iwa5txonrai.png"
                },
                {
                    "title": "AWS",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953660/p32929-Portfolio/lbkxzlnptf7fb98ibygk.png"
                },
                {
                    "title": "DigitalOcean",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953661/p32929-Portfolio/cv4v4eqdd1kqfejpzjve.svg"
                },
                {
                    "title": "Figma",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953663/p32929-Portfolio/gsnn9d1bnhdwrtevhkfo.svg"
                },
                {
                    "title": "Heroku",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953665/p32929-Portfolio/gvqd27jwhbervukt9cp8.svg"
                },
                {
                    "title": "Yarn",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953667/p32929-Portfolio/e1rl4muxyzrrktprzfwm.svg"
                },
                {
                    "title": "npm",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953669/p32929-Portfolio/tqosczlbefj9ys2zknxf.svg"
                },
                {
                    "title": "Tampermonkey",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953672/p32929-Portfolio/ev9nw3qqt4g4dqaolpb8.png"
                },
                {
                    "title": "Greasemonkey",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953673/p32929-Portfolio/jkr89mmmy03y3a4vt2s9.png"
                },
                {
                    "title": "Linux",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953674/p32929-Portfolio/ahkm9tperjozsqnlyyjj.png"
                },
                {
                    "title": "Adobe Photoshop",
                    "logo": "https://www.adobe.com/content/dam/cc/icons/photoshop-mobile.svg"
                }
            ]
        }
    ]

    static projects: Array<ITitledListItem> = [
        {
            "text": "Web Apps",
            "arr": [
                {
                    "title": "Agent Inbox",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/agent-inbox/icon.png",
                    "desc": "A small web page where you and your AI agents work through items together, with folders, tabs, status lines and a plain JSON API",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/agent-inbox"
                },
                {
                    "title": "Draconia",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/draconia/icon.png",
                    "desc": "Every Draconia Malfoy (Malfoid, female Draco Malfoy) AI video on YouTube in one list. Sort by views, track what you watched, hide channels",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/draconia"
                },
                {
                    "title": "FirstPage",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/firstpage/icon.png",
                    "desc": "Simple browser homepage with only your own links. Add a site once and it is one click away every time, saved in your browser with no account",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/firstpage"
                },
                {
                    "title": "Fayaz Bin Salam Portfolio v3",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/portfolio-v3/icon.png",
                    "desc": "Free developer portfolio template with light and dark mode. Change one file to make it yours and publish it on GitHub Pages, no backend needed",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/portfolio-v3"
                },
                {
                    "title": "Fayaz Bin Salam Portfolio v2",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/portfolio-v2/icon.png",
                    "desc": "Free developer portfolio template. Fork it, put your details in one file and publish it on GitHub Pages for free, with no backend",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/portfolio-v2"
                },
                {
                    "title": "Fayaz Bin Salam Portfolio v1",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/portfolio-v1/icon.png",
                    "desc": "My very first React portfolio, a simple developer portfolio template from 2018. Kept as history. Edit five small files and publish it on GitHub Pages",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/portfolio-v1"
                },
                {
                    "title": "CodePresent",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/codepresent/icon.png",
                    "desc": "Turn code into slide presentations and narrated videos in your browser. AI drafts the deck from a GitHub repo or ZIP, and your keys stay with you",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/codepresent"
                },
                {
                    "title": "Lantern",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/lantern/icon.png",
                    "desc": "Self-hosted Linux server dashboard. See status, CPU, memory and logs, restart services in one click, and use a terminal, all from one web page",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/lantern"
                },
                {
                    "title": "Duas",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/duas",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953716/p32929-Portfolio/uxrwfhg48dvg4fvyulp2.png",
                    "desc": "Keep the duas you recite in one calm place, find more in trusted dua books, and read their meaning in your own language"
                },
                {
                    "title": "Sha1ToMd5",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/sha1tomd5",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953716/p32929-Portfolio/fkjurkfivkg7sekog3zd.png",
                    "desc": "A simple utility tool to convert Google Play Release APK Sha1 value to MD5 for Facebook login to work. "
                },
                {
                    "title": "dobd.xyz",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759957058/p32929-Portfolio/28c88030-dee9-4b3f-b87a-47dacd6bb559.png",
                    "desc": "Best online downloader for YouTube, Facebook, Instagram, Tiktok and more",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/dobd-xyz"
                },
                {
                    "title": "s3cr3tm3",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/s3cr3tm3",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953717/p32929-Portfolio/lyvlfnllm5nz2grxpy2j.png",
                    "desc": "Share secret messages secretely"
                },
                {
                    "title": "OrderZesty",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759957385/p32929-Portfolio/88cadd33-42ca-4f3b-9ec0-a3776f9fffac.png",
                    "desc": "Personal chef service delivering fresh signature meals.",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/orderzesty"
                },
                {
                    "title": "DramaDB",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759956967/p32929-Portfolio/fa8624a5-6b99-42b7-838c-3041b914bdef.png",
                    "desc": "A serverless hobby project that lets you filter Asian drama by country, genre, status, year and popularity",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/dramadb"
                },
                {
                    "title": "Sh0Sh0",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953720/p32929-Portfolio/vuvvkxybhvjr2xatae3c.png",
                    "desc": "A beautifully created Absolutely FREE URL shortener for everyone made using React Shadcn Firebase. ",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/sh0sh0"
                },
                {
                    "title": "Github Trending",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953721/p32929-Portfolio/bq04mew5dk4xypq93m4f.png",
                    "desc": "A simple webpage that scrapes github LIVE in front of your eyes and gets the list of trending repositories",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/github-trending-repos"
                },
                {
                    "title": "BreakingMars",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953722/p32929-Portfolio/bbmiou02w0npfsol8qme.png",
                    "desc": "#1 Leading & Effortless Prospect Perceiving Platform",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/breakingmars"
                },
                {
                    "title": "Voomnow",
                    "desc": "Next generation audio recorder",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953723/p32929-Portfolio/igbmfmmzeqjuzrc0enru.svg",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/voomnow"
                },
                {
                    "title": "Shajao",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953727/p32929-Portfolio/lv6ojs0usbvtvfz2ds7b.webp",
                    "desc": "Framing Happiness",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/shajao"
                },
                {
                    "title": "ChargeOnSite",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953728/p32929-Portfolio/za7co13fblvng1qcqbvs.png",
                    "desc": "Charge OnSite",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/chargeonsite"
                },
                {
                    "title": "MathFinity",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953728/p32929-Portfolio/qxppp8ooaljeezda2ydh.png",
                    "desc": "A fast arithmetic game. Solve as many sums as you can before the timer runs out, then see how you did on each one",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/mathfinity"
                },
                {
                    "title": "Quran Flutter",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759956231/p32929-Portfolio/app_icon_pgruwb.png",
                    "desc": "Read the Quran with translations, listen to 42 reciters and memorize ayat with looped audio, free and with no ads",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/quran"
                },
                {
                    "title": "Ollama Models Explorer",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759956801/p32929-Portfolio/a8efa895-afde-42e0-9a45-aba8398b6d69.png",
                    "desc": "A modern, dark-themed UI for exploring and filtering Ollama AI models",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/ollama-models-explorer"
                },
                {
                    "title": "Notes Offline",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759956889/p32929-Portfolio/b140a7e0-76dd-4c49-ab58-f2ff217cd1cf.png",
                    "desc": "A modern, offline-first note-taking application that works entirely in your browser",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/notes-offline"
                },
                {
                    "title": "ghcdn",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759957441/p32929-Portfolio/4eb265f5-4bef-449d-ad98-14de6d6b1c6e.png",
                    "desc": "A Next.js application that serves GitHub and Gist content as a CDN",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/ghcdn"
                },
                {
                    "title": "Instant.site",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759957834/p32929-Portfolio/Screenshot_2025-10-09_at_01-09-42_Instant.site_-_AI-Powered_Website_Generation_Platform_xmsonx.png",
                    "desc": "Transform your ideas into fully functional websites using the power of AI. No coding required, just describe what you want to build.",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/instant-site"
                },
                {
                    "title": "AskBrain",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759958532/p32929-Portfolio/cadf4a8d-1fe6-46ce-aa40-804ccaf6d4e4.png",
                    "desc": "Intelligent Chat Companion",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/bbrain"
                },
                {
                    "title": "openai-gemini-api-key-rotator",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759959873/p32929-Portfolio/d954bab9-ef3c-4a03-9e01-fd0c780b8bce.png",
                    "desc": "Node.js proxy server for automatic API key rotation across multiple LLM providers (OpenAI, Gemini, Groq, OpenRouter, etc.). Zero external dependencies.",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/rotato"
                },
                {
                    "title": "Artul.ai",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759996496/p32929-Portfolio/a1f58de7-2e32-49a3-ab45-1e9ceca86f6b.png",
                    "desc": "Finalcial research using the help of AI",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/artul-ai"
                },
                {
                    "title": "node_file_manager_server",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759997260/p32929-Portfolio/4539f4ca-8dd7-4886-9b59-06185792c4cd.png",
                    "desc": "A lightweight, self-hosted file manager with zero external dependencies",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/hopper"
                },
                {
                    "title": "CFood",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759997876/p32929-Portfolio/932f7e37-fef3-478c-9073-a1323f5f70aa.png",
                    "desc": "Browse over 10,000 nutritionally complete DIY recipes, filter by cost and diet, and turn the ones you pick into one shopping list",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/cfood"
                },
                {
                    "title": "Link in bio",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759998616/p32929-Portfolio/74ae0b2d-243f-4dda-9ef5-e3c026cb9f17.png",
                    "desc": "An elegant, single-page HTML link-in-bio, perfect for everyone",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/link-in-bio"
                },
                
            ]
        },
        {
            "text": "iOS Apps",
            "arr": [
                {
                    "title": "Adblock for YT",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/adblock-youtube-safari-ios",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953729/p32929-Portfolio/akip3ptlsv4hve4t8kse.webp",
                    "desc": "Removes ads from YT videos, embedded videos on third party websites and streams."
                },
                {
                    "title": "Al Quran by Quran Touch",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/al-quran",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953730/p32929-Portfolio/vl2xlb59cr4mz1d4ex9j.webp",
                    "desc": "The most comprehensive Muslim App!"
                },
                {
                    "title": "BBrain",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759959509/p32929-Portfolio/c11c7993-84c7-4694-b648-87f6f64987ac.png",
                    "desc": "all-in-one AI-powered chatbot, designed to write, learn, and create for you!",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/bbrain"
                },
            ]
        },
        {
            "text": "Android Apps",
            "arr": [
                {
                    "title": "Bartabahok",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/bartabahok/icon.png",
                    "desc": "AI chat app for Android where you get messages from anyone you describe, in one-to-one or group chats, using your own key for any OpenAI-compatible AI",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/bartabahok"
                },
                {
                    "title": "Cut Copy Paste",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/cut-copy-paste/icon.png",
                    "desc": "Paste anywhere on Android, even in apps and websites that block pasting. A small keyboard types your clipboard in for you, with history and snippets",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/cut-copy-paste"
                },
                {
                    "title": "Daily Todos",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/daily-todos/icon.png",
                    "desc": "Daily to-do list widget for Android. Tick off things you do every day on your home screen, and they untick themselves overnight",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/daily-todos"
                },
                {
                    "title": "Fay Keyboard",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/fay-keyboard/icon.png",
                    "desc": "Fast Bengali phonetic keyboard for Android. Type ami and get আমি, with suggestions and swipe typing. No internet permission, so your typing stays private",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/fay-keyboard"
                },
                {
                    "title": "FCloud",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/fcloud/icon.png",
                    "desc": "Back up and restore your contacts, call logs and SMS with your Google account. Free, simple, and no duplicates when you restore on a new phone",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/fcloud"
                },
                {
                    "title": "Global Chats",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/global-chats/icon.png",
                    "desc": "Anonymous chat rooms for every country. Join in one tap with no sign-up, chat privately with end-to-end encryption, public messages vanish in 24 hours",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/global-chats"
                },
                {
                    "title": "GradeMate",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/grademate/icon.png",
                    "desc": "Free GPA and CGPA calculator for students, with SSC/HSC GPA, percentage, UK degree class and more. Each method explains how it works. Offline, no ads",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/grademate"
                },
                {
                    "title": "IMEI Chat",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/imei-chat/icon.png",
                    "desc": "One global chat room with no sign-up. You are just your phone, every message shows the sender's phone brand, model and a short device ID",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/imei-chat"
                },
                {
                    "title": "ListN'Launch",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/listnlaunch/icon.png",
                    "desc": "Open any app even in ultra or maximum power saving mode. A fast floating app list with search, favourites, recent apps and widgets",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/listnlaunch"
                },
                {
                    "title": "MegaMind Meditation",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/megamind-meditation/icon.png",
                    "desc": "Simple meditation audio player. Add your own meditation or affirmation audios, repeat each one, and save them as playlists. Works offline",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/megamind-meditation"
                },
                {
                    "title": "Motivator",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/motivator/icon.png",
                    "desc": "App blocker that keeps you motivated. Block distracting apps and see your own goal and photo every time you open one",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/motivator"
                },
                {
                    "title": "Notification Light",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/notification-light/icon.png",
                    "desc": "A notification LED for phones that don't have one. Thin coloured lines show which apps have notifications while the screen is off",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/notification-light"
                },
                {
                    "title": "Vision Board",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/vision-board/icon.png",
                    "desc": "Vision board app for your goals and dreams. Make boards of photos and words, play them as a slideshow and set them as your wallpaper",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/vision-board"
                },
                {
                    "title": "Mega LLM",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/mega-llm/icon.png",
                    "desc": "One AI chat app for OpenAI, Claude, Gemini, Ollama, LM Studio and any OpenAI-compatible server, with your own API keys",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/mega-llm"
                },
                {
                    "title": "Remote for Claude Code",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/remote-for-claude-code/icon.png",
                    "desc": "Control Claude Code on your computer from your Android phone. Start sessions, chat and answer permission prompts, paired with a simple desktop app",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/remote-for-claude-code"
                },
                {
                    "title": "Mephisto Chess",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/mephisto-chess/icon.png",
                    "desc": "Offline chess app that plays against you and teaches you while you play. A teacher mode, lessons, 81 puzzles and 9 skill levels, with no ads or account",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/mephisto-chess"
                },
                {
                    "title": "My Workout Tracker",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/my-workout-tracker/icon.png",
                    "desc": "Free workout tracker for Android and iPhone with no paywall, no account and no internet needed. Log your sets, see your training days and watch your progress",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/my-workout-tracker"
                },
                {
                    "title": "LET - Life Events Tracker",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/let/icon.png",
                    "desc": "Offline habit and life event tracker. Log habits, numbers and notes each day, then see your streaks, trends and patterns. Your data stays on your phone",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/let"
                },
                {
                    "title": "Al Quran by Quran Touch",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/al-quran",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953730/p32929-Portfolio/wbqu2kumx4x1gflzyrwk.webp",
                    "desc": "The most comprehensive Muslim App!"
                },
                {
                    "title": "Thamao",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/thamao",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759959657/p32929-Portfolio/96a6581f-d8da-45d6-8f81-fbc174770011.png",
                    "desc": "বাংলাদেশে স্মার্টফোনের চুরি এবার অসম্ভব",
                },
                {
                    "title": "Desplash",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953732/p32929-Portfolio/tjep6ry89lcaugkag7lc.png",
                    "desc": "Automatic Free High Quality Wallpapers powered by Unsplash.com",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/desplash"
                },
                {
                    "title": "The Great Postman",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/the-great-postman",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953733/p32929-Portfolio/lmrghcs9ldwdh7oopndw.png",
                    "desc": "Powerful, Lightweight REST API client for Android",
                },
                {
                    "title": "Sleepy - Addiction Remover",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/put-phone-down",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953733/p32929-Portfolio/w8t9tdvtahlevnct5fm3.png",
                    "desc": "The one and only EFFECTIVE addiction remover on Google Play store",
                },
                {
                    "title": "Best CGPA Calculator",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/cgpa-calculator",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953734/p32929-Portfolio/l73jlewnduvk8trhfwhw.png",
                    "desc": "A simple yet effective CGPA Calculator for University students",
                },
                {
                    "title": "Buy Sell BD",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/buy-sell-bd",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953735/p32929-Portfolio/unnr5vmmsj3vc01m0cis.png",
                    "desc": "A better & more reliable alternative for Bikroy.com - A marketplace app for buying-selling new/used goods",
                },
                {
                    "title": "ExIn",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953736/p32929-Portfolio/gp4g66psyammyl5ll8nf.png",
                    "desc": "A Simple & user friendly income-expense tracker ",
                },
                {
                    "title": "I am free",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/i-am-free",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953736/p32929-Portfolio/wjfouxqiq7opw9rikcs5.png",
                    "desc": "বেকার মুক্ত বাংলাদেশ গড়ার লক্ষ্যে - I am FREE",
                },
                {
                    "title": "Awesome NCTB",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/awesome-nctb",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953737/p32929-Portfolio/jyhb68lrsgxorjkqkwcr.png",
                    "desc": "Download NCTB Books easily and Free",
                },
                {
                    "title": "বৃক্ষ ( Brikkho )",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/brikkho",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953737/p32929-Portfolio/lmgjxmedakpambijfiwf.png",
                    "desc": "Learn about trees in your fingertips",
                },
                {
                    "title": "IQQuiz",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/iqquiz",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953738/p32929-Portfolio/gfn5thxnv1sscpzzi1jb.jpg",
                    "desc": "A simple IQ game",
                },
                {
                    "title": "BirdsLover",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/birdslover",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953739/p32929-Portfolio/zllbyinuroofovnwsemr.png",
                    "desc": "Learn about birds in your fingertips",
                },
                {
                    "title": "Animal Lover",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/animal-lover",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953739/p32929-Portfolio/mphgkw01iqmxbwlysbxr.png",
                    "desc": "Learn about birds in your fingertips",
                },
                {
                    "title": "Jibanananda Recitation (Abritti)",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/jibanananda-recitation",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953740/p32929-Portfolio/kxflwu40pru47b6tumad.jpg",
                    "desc": "50+ poems of Jibanananda Das with audio recitation",
                },
                {
                    "title": "MathLover (Simple, Infinite, Math game)",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/mathlover",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953741/p32929-Portfolio/skcqwayohqyw0wqposbx.png",
                    "desc": "MathLover is a simple, infinite mathematical problem solving game for everyone.",
                },
                {
                    "title": "Hospitals BD",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953741/p32929-Portfolio/fdmrcc4stva7xwqaxslh.png",
                    "desc": "Get nearest Hospital Information in Bangladesh in your fingertips",
                },
                {
                    "title": "BirthdayBot",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/birthdaybot",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953742/p32929-Portfolio/m1erhymltnig4op00hov.png",
                    "desc": "Birthday wishing apps, made for individual people...",
                },
                {
                    "title": "BBrain",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759959509/p32929-Portfolio/c11c7993-84c7-4694-b648-87f6f64987ac.png",
                    "desc": "all-in-one AI-powered chatbot, designed to write, learn, and create for you!",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/bbrain"
                },
            ]
        },
        {
            "text": "Desktop Apps",
            "arr": [
                {
                    "title": "Mega LLM",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/mega-llm/icon.png",
                    "desc": "One AI chat app for OpenAI, Claude, Gemini, Ollama, LM Studio and any OpenAI-compatible server, with your own API keys",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/mega-llm"
                },
                {
                    "title": "Remote for Claude Code",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/remote-for-claude-code/icon.png",
                    "desc": "Control Claude Code on your computer from your Android phone. Start sessions, chat and answer permission prompts, paired with a simple desktop app",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/remote-for-claude-code"
                },
                {
                    "title": "Boom",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/boom/icon.png",
                    "desc": "Force quit every open app on your Mac in one click from the menu bar, or close everything and shut down. Finder and the Dock stay safe",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/boom"
                },
                {
                    "title": "Oxru",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/oxru/icon.png",
                    "desc": "Lightweight code editor for the terminal or its own window, with all of a project's terminals inside it. Uses a fraction of VS Code's memory",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/oxru"
                },
                {
                    "title": "ByteBroom",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/bytebroom/icon.png",
                    "desc": "Mac disk cleaner that finds what is safe to delete, like old build folders, caches and leftover app files, and frees up space in a few clicks",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/bytebroom"
                },
                {
                    "title": "Roxaruu",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/roxaruu/icon.png",
                    "desc": "A keyboard-first code editor with terminals built in. Every shortcut is shown where it applies. On macOS, Windows, Linux and any browser",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/roxaruu"
                },
                {
                    "title": "PotatoTimer",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953743/p32929-Portfolio/lataemg2hhqzsapj6myo.ico",
                    "desc": "A pomotodo app that forces you to take a break - created using ElectronJS",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/potatotimer"
                },
                {
                    "title": "Pomota",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953744/p32929-Portfolio/mmfrjgsasnmxk26gocgr.png",
                    "desc": "A simple user-friendly cross-platform tauri based pomodoro timer app that forces you to take a break",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/pomota"
                },
                {
                    "title": "google calender widget",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953744/p32929-Portfolio/thx3jsstoglsftxemvsi.png",
                    "desc": "An unofficial google calendar desktop widget for Windows, Mac and Linux ",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/google-calendar-widget"
                },
                {
                    "title": "MacJuiceMonitor",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953745/p32929-Portfolio/nixhwhleqc36jhpd3wth.png",
                    "desc": "Your essential tool for keeping track of all your Bluetooth-connected devices' battery levels, conveniently located in the macOS menu bar",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/macjuicemonitor"
                }
            ]
        },
        {
            "text": "Command Line Interfaces ( CLIs )",
            "arr": [
                {
                    "title": "oaifai",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/oaifai/icon.png",
                    "desc": "Connect Ubuntu Server to WiFi from a simple terminal list, without NetworkManager or hand-written netplan files. Rolls back if it fails",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/oaifai"
                },
                {
                    "title": "cccsss",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/cccsss/icon.png",
                    "desc": "Browse your Claude Code sessions in the terminal, read any of them, and resume one with the exact command. Zero dependencies",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/cccsss"
                },
                {
                    "title": "HeartCode",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/heartcode/icon.png",
                    "desc": "Zero-dependency coding agent for your terminal. Works with any OpenAI-compatible model, free or local, and switches models when one fails",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/heartcode"
                },
                {
                    "title": "opencc",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/opencc/icon.png",
                    "desc": "Use Claude Code with free or local models. A zero-dependency proxy that sends it to any OpenAI-compatible API and switches models when one fails",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/opencc"
                },
                {
                    "title": "Shortcut Virus Remover",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953746/p32929-Portfolio/aokzrnxlpexmy7qikw4l.png",
                    "desc": "Shortcut virus remover script for Windows",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/shortcut-virus-remover"
                },
                {
                    "title": "Fay",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953747/p32929-Portfolio/gbfittv1n99ud3u4b9hp.png",
                    "desc": "A simple cross platform CLI app written in Rust to automate multiple shell ( bash or cmd ) commands",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/fay"
                },
                {
                    "title": "SIIN",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953747/p32929-Portfolio/itynf13rmr9yawofgigu.png",
                    "desc": "A batch installer that downloads and installs a list of apps, written in Rust ( Kinda like Ninite )",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/siin"
                },
                {
                    "title": "ccheckpoints",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759960038/p32929-Portfolio/4c40c36f-5751-4771-879a-02da5684e69b.png",
                    "desc": "A checkpoint system for Claude Code CLI that automatically tracks your coding sessions. Inspired by Cursor IDE's checkpoint feature",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/ccheckpoints"
                },
                {
                    "title": "CMDN",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759969311/p32929-Portfolio/c2f17ede-54ae-424c-aa38-e8f915bc89c7.png",
                    "desc": "A simple CLI notification tool - just run any command with cmdn command and get notified when it's done!",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/cmdn"
                },
                
            ]
        },
        {
            "text": "Automations",
            "arr": [
                {
                    "title": "Dingtone Bot",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953748/p32929-Portfolio/jynw5l2hujbprz9q4v5e.png",
                    "desc": "A bot made using Python and UIAutomator2 to automate watching ads on certain apps to get credits",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/dingtone-bot"
                },
                {
                    "title": "Indeed-Linkedin bot",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953749/p32929-Portfolio/necalptsa0wbyzwzfrwh.png",
                    "desc": "An automation bot created using playwright to automate applying jobs on Indeed and Linkedin",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/indeed-linkedin-bot"
                }
            ]
        },
        {
            "text": "Libraries / Packages / Crates",
            "arr": [
                {
                    "title": "tabrider",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/tabrider-example/icon.png",
                    "desc": "A powerful Chrome extension automation engine with Playwright-style API for browser automation",
                    "link": "https://www.npmjs.com/package/tabrider"
                },
                {
                    "title": "AndroidEasySQL-Library",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953749/p32929-Portfolio/n8bozwxyx4rprc5ycc3a.svg",
                    "desc": "An Easier & Lazier approach to SQL database for Android",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/androideasysql-library"
                },
                {
                    "title": "AndroidAppLockscreen",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953753/p32929-Portfolio/p3v3uqavlmgbibk4gi5d.svg",
                    "desc": "An Easier & Lazier approach to getting runtime permission in Android ",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/androidapplockscreen"
                },
                {
                    "title": "Manufacturer Battery Optimization",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953755/p32929-Portfolio/fnsdi6zs4luri3rn3eyz.svg",
                    "desc": "Simple helper class for Android Battery Optimization ignoring in some devices",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/manufacturer-battery-optimization"
                },
                {
                    "title": "MyHouse Ads Android",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953757/p32929-Portfolio/e5veb7eiqkalchfv1jz4.svg",
                    "desc": "A library for cross promoting own apps within own apps - for Android",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/myhouse-ads-android"
                },
                {
                    "title": "House Ads 2",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953759/p32929-Portfolio/guc2wl2f1jehecdhkcub.svg",
                    "desc": "A library ( V2 ) for cross promoting own apps within own apps - for Android",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/house-ads-2"
                },
                {
                    "title": "Android App Updater",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953761/p32929-Portfolio/cyijnfqkcjafqmdbx8yh.svg",
                    "desc": "A simple, Lightweight App Updater Library for Android",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/android-app-updater"
                },
                {
                    "title": "Office About",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953763/p32929-Portfolio/fqf0l1opfn8yywxtw1ie.svg",
                    "desc": "A simple about screen library for Android for a Team of people",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/office-about"
                },
                {
                    "title": "MaterialOfficeAbout",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/material-office-about/icon.svg",
                    "desc": "Older Java version of Office About. A Material Design About Us screen for Android team apps, loaded from one JSON file you host",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/material-office-about"
                },
                {
                    "title": "Json Viewer Android",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953765/p32929-Portfolio/fgofi32tp4elpw3v5ns1.svg",
                    "desc": "A simple JSON Viewer for Android"
                },
                {
                    "title": "Android Receivers Library",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953767/p32929-Portfolio/vyndgqayowmrtjl1a6rk.svg",
                    "desc": "A library for simpler BroadcastReceiver implementations"
                },
                {
                    "title": "Fay",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953768/p32929-Portfolio/mtf6bvd8hhi0unmqa9y4.png",
                    "desc": "A simple cross platform CLI app written in Rust to automate multiple shell ( bash or cmd ) commands",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/fay"
                },
                {
                    "title": "fayfetch",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953769/p32929-Portfolio/ldcqcxsrpq9ezy8t4mwu.png",
                    "desc": "A simple wrapper for Fetch",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/fayfetch"
                },
                {
                    "title": "fjsondb",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953769/p32929-Portfolio/wkomtfhcknwmkusxkywk.png",
                    "desc": "A fast and simple JSON database for NodeJS",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/fjsondb"
                },
                {
                    "title": "str_template",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953770/p32929-Portfolio/hstypwqu8smet00nejpx.png",
                    "desc": "A fast and simple string templating library, written in TypeScript ( Supports both Client side and Server side JavaScript / TypeScript )",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/str-template"
                },
                {
                    "title": "use-megamind",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953770/p32929-Portfolio/k8eik3jt572pm6gwisl2.png",
                    "desc": " A simple react hook for managing asynchronous function calls with ease on the client side ",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/use-megamind"
                },
                {
                    "title": "EasiestDB",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953771/p32929-Portfolio/wz0dtwh1l54flh0jw7wl.png",
                    "desc": "The Easiest and the Laziest approach to Flutter SQL Database.",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/easiestdb"
                },
                {
                    "title": "Simply Wifi",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953771/p32929-Portfolio/etyle21lx8fn2bx1noaj.png",
                    "desc": "A simplified version of the wifi_iot package",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/simply-wifi"
                },
                {
                    "title": "audio_duration",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953772/p32929-Portfolio/plbqz7r3fvripuhztsuk.png",
                    "desc": "Just a simple flutter package to get the duration of any audio file ( like: mp3 ) in milliseconds",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/audio-duration"
                },
                {
                    "title": "go_easy",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759998378/p32929-Portfolio/900f80e1-ef6c-4208-99c3-9cc798f9089e.png",
                    "desc": "A custom Golang / Go compiler that makes unused variables warning instead of error to make running Go easier and faster",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/go-easy"
                },
                
            ]
        },
        {
            "text": "Extensions / Plugins / Addons",
            "arr": [
                {
                    "title": "Mega LLM",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/mega-llm/icon.png",
                    "desc": "One AI chat app for OpenAI, Claude, Gemini, Ollama, LM Studio and any OpenAI-compatible server, with your own API keys",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/mega-llm"
                },
                {
                    "title": "tabrider example",
                    "logo": "https://raw.githubusercontent.com/p32929/p32929_openstore/main/screenshots/tabrider-example/icon.png",
                    "desc": "Example Chrome extension for tabrider, a Playwright-style browser automation library that runs inside your extension, in your real browser",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/tabrider-example"
                },
                {
                    "title": "vscode nvim leave insertmode",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953773/p32929-Portfolio/jh0hcuo6bd9b4hexr3un.png",
                    "desc": "This basic VSCode extension ensures that neovim is in normal mode switching between text editor panels.",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/vscode-nvim-leave-insertmode"
                },
                {
                    "title": "one console log",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953774/p32929-Portfolio/rghqm4bddealamuukvtg.png",
                    "desc": "A modified version of the turbo-console-log that adds only one line of console instead of multiples.",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/one-console-log"
                },
                {
                    "title": "Home",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953774/p32929-Portfolio/zyremw2r9kjgt19upvrw.png",
                    "desc": "A Simple homepage extension created using Shadcn, React, TypeScript, usm-redux etc ",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/home"
                },
                {
                    "title": "obsidotion",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953776/p32929-Portfolio/x8ci9sbwrt2xqmvgneeo.svg",
                    "desc": "Asimple obsidian plugin that syncs from/to obsidian/notion ",
                    "link": "https://openstore.pfay.workers.dev/app/p32929/obsidotion"
                }
            ]
        }
    ]

    static contacts: Array<ITitledListItem> = [
        {
            "text": "Contact me",
            "arr": [
                {
                    "title": "WhatsApp ( Recommended )",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953782/p32929-Portfolio/d1uucq66hmbgcynycfdl.png",
                    "link": "https://api.whatsapp.com/send?phone=8801796306262",
                    "desc": "+8801796306262"
                },
                {
                    "title": "Email",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953785/p32929-Portfolio/ouu3fh4clard9ntdzyuc.png",
                    "desc": "p32929.ceo@gmail.com",
                    "link": "mailto:p32929.ceo@gmail.com"
                },
                {
                    "title": "Telegram",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953787/p32929-Portfolio/uku6v0wodyoet9wnualx.png",
                    "desc": "@p32929",
                    "link": "https://t.me/p32929"
                }
            ]
        },
        {
            "text": "Others",
            "arr": [
                {
                    "title": "Anywhere on the internet",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953789/p32929-Portfolio/bw2xewshxu1o4br8xu7l.png",
                    "desc": "@p32929"
                },
                {
                    "title": "GitHub",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953790/p32929-Portfolio/fjttxwybmxyt6s5iymj9.png",
                    "link": "https://github.com/p32929/"
                },
                {
                    "title": "LinkedIn",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953790/p32929-Portfolio/w6kp4drxtdusgbfxkzcd.png",
                    "link": "https://www.linkedin.com/in/p32929/"
                },
                {
                    "title": "Facebook",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953791/p32929-Portfolio/xqogmxrh3iqlbsfh62os.png",
                    "link": "https://www.facebook.com/p32929"
                },
                {
                    "title": "Twitter",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953792/p32929-Portfolio/efkatysmuj0ovuvpqmis.png",
                    "link": "https://twitter.com/p32929"
                },
                {
                    "title": "Instagram",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953792/p32929-Portfolio/qclabdghgroeajegykyh.png",
                    "link": "https://www.instagram.com/p32929/"
                },
                {
                    "title": "Fiverr",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953793/p32929-Portfolio/kjsge0khbq1ebn0c2vl9.svg",
                    "link": "https://www.fiverr.com/users/fayazbinsalam/"
                },
                {
                    "title": "Upwork",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953795/p32929-Portfolio/iam4vr6b2xbhlslb6llj.svg",
                    "link": "https://www.upwork.com/freelancers/~017dbf657b99b0c1c1"
                },
                {
                    "title": "Medium",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953796/p32929-Portfolio/bpo7hebyq2da7ondysml.png",
                    "link": "https://medium.com/@p32929_77176"
                },
                {
                    "title": "xda",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953797/p32929-Portfolio/cd5sq3orqzh0bf42oc6x.svg",
                    "link": "https://forum.xda-developers.com/m/p32929.5346826/"
                },
                {
                    "title": "Product Hunt",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953799/p32929-Portfolio/rvjrn2ksxilxl803h0te.png",
                    "link": "https://www.producthunt.com/@p32929"
                },
                {
                    "title": "UVA Online Judge",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953799/p32929-Portfolio/gvivxscmvwfz6rannsvu.png",
                    "link": "https://uhunt.onlinejudge.org/id/590978"
                },
                {
                    "title": "URI Online Judge",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953800/p32929-Portfolio/mebrp9cdbrxwocudyand.png",
                    "link": "https://www.beecrowd.com.br/judge/en/profile/76542"
                },
                {
                    "title": "Buy Me a Coffee",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953801/p32929-Portfolio/tp2enqz5y9k7xvyacdtt.png",
                    "link": "https://www.buymeacoffee.com/p32929"
                },
                {
                    "title": "Skype",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953801/p32929-Portfolio/y3hxyezaol0ui8lvdduc.png",
                    "desc": "p32929",
                    "link": "skype:p32929?chat"
                }
            ]
        },
        {
            "text": "Thank you for visiting my portfolio",
            "arr": [
                {
                    "title": "Click on the link button",
                    "desc": "To create your own portfolio. It will only take around 3 minutes",
                    "logo": "https://res.cloudinary.com/p32929/image/upload/v1759953803/p32929-Portfolio/xbaf4itpedklp1t67kdo.png",
                    "link": "https://github.com/p32929/p32929.github.io/"
                }
            ]
        }
    ]
}

//
// Dont change anything below this line
//
export const combinedInformation: ICombinedInformation = {
    initialInformation: DynamicValues.initialInformation,
    directMessageItems: DynamicValues.directMessageItems,
    routes: [
        {
            name: "About",
            items: DynamicValues.about,
        },
        {
            name: "Skills",
            items: DynamicValues.skills,
        },
        {
            name: "Projects",
            items: DynamicValues.projects,
        },
        {
            name: "Contact",
            items: DynamicValues.contacts,
        },
    ]
}
