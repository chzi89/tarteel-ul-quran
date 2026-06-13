import React from 'react';
import Image from 'next/image';

export default function TarteelHome() {
  return (
    <>
      <div>
        

<header className="bg-white/70 backdrop-blur-md fixed top-0 w-full z-50 border-b border-white/10 shadow-2xl shadow-emerald-900/5">
<nav className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
<div className="flex items-center gap-3">
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img alt="Tarteel Logo" className="h-10 w-10" src="/globe.svg" />
<div className="font-headline-md text-headline-md font-bold text-primary"> Tarteel-ul-Quran </div>
</div>
<div className="hidden md:flex items-center gap-8">
<a className="text-primary border-b-2 border-secondary font-bold pb-1 font-label-lg text-label-lg" href="#">Home</a>
<a className="text-on-surface-variant hover:text-primary transition-colors font-label-lg text-label-lg" href="#">About</a>
<a className="text-on-surface-variant hover:text-primary transition-colors font-label-lg text-label-lg" href="#">Courses</a>
<a className="text-on-surface-variant hover:text-primary transition-colors font-label-lg text-label-lg" href="#">Contact</a>
</div>
<div className="flex items-center gap-4">
<button className="hidden sm:block text-primary font-label-lg text-label-lg px-4 py-2 hover:bg-white/20 transition-all">Login</button>
<button className="bg-primary text-on-primary font-label-lg text-label-lg px-6 py-2.5 rounded-full hover:scale-95 active:scale-90 transition-transform shadow-lg shadow-emerald-900/20">Sign Up</button>
</div>
</nav>
</header>
<main className="geometric-bg">
{/* Hero Section */}
<section className="pt-32 pb-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden">
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
<div className="reveal active">
<h1 className="font-display-lg text-display-lg text-primary mb-6 leading-tight">
                        Learn Quran with <span className="text-secondary">Tajweed</span>, Understanding & Excellence
                    </h1>
<p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl">
                        Embark on a spiritual journey of enlightenment with our world-class scholars. Master the art of recitation and the wisdom of the Quran through personalized online learning.
                    </p>
<div className="flex flex-wrap gap-4">
<button className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-lg text-label-lg shadow-xl shadow-emerald-900/20 hover:bg-on-primary-fixed-variant transition-colors flex items-center gap-2 group">
                            Enroll Now 
                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
<button className="glass-card text-primary border border-primary/20 px-8 py-4 rounded-full font-label-lg text-label-lg hover:bg-white/40 transition-all">
                            Free Trial
                        </button>
</div>
</div>
<div className="relative reveal active delay-200">
<div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-fixed/20 rounded-full blur-3xl"></div>
{/* eslint-disable-next-line @next/next/no-img-element */}
<img className="w-full h-auto rounded-3xl shadow-2xl ring-1 ring-white/20 transform hover:scale-[1.02] transition-transform duration-500" alt="A beautiful, high-quality illustration of a young child sitting peacefully and reading from a large, open Holy Quran. The setting is a serene, sunlit room with elegant Islamic architectural details. The light is warm and ethereal, highlighting the child's focused expression. The color palette is dominated by deep emerald greens, soft creams, and golden accents, creating a premium and spiritual atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC01whJ1ORjDZKJkKbjyZe7xVgoIkpdKo3nU1v0YtBfyYXkztzcvDUJS8jr9249T10Y8iNj4-JIqLOjqgNiN6yu-YtWrgbSIjwcPPL_8nZVdDI94GalwST9WiQxTYYcPY4hL9NxhqO6MOr2TpiefNy4w1NtDK89-x-F0KxT3k5tFXIeXsqATl4p2Jl7JrgFUYptX43LB0l_CvMrtbklUZy3y-hC1eeS3iLJoaOLq2fj64wZlU4WvnQMDyXn17hWCwjM_l5BWMjaAVPd"/>
</div>
</div>
</section>
{/* Stats Section */}
<section className="py-stack-lg bg-primary-container text-on-primary">
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter text-center">
<div className="reveal">
<div className="font-display-md text-display-md text-secondary-fixed mb-2" data-count="10000">10,000+</div>
<div className="font-label-lg text-label-lg uppercase tracking-widest opacity-80">Students Worldwide</div>
</div>
<div className="reveal delay-100">
<div className="font-display-md text-display-md text-secondary-fixed mb-2" data-count="200">200+</div>
<div className="font-label-lg text-label-lg uppercase tracking-widest opacity-80">Certified Teachers</div>
</div>
<div className="reveal delay-200">
<div className="font-display-md text-display-md text-secondary-fixed mb-2" data-count="50">50+</div>
<div className="font-label-lg text-label-lg uppercase tracking-widest opacity-80">Countries Reached</div>
</div>
</div>
</div>
</section>
{/* Featured Courses Section */}
<section className="py-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
<div className="text-center mb-16 reveal">
<h2 className="font-display-md text-display-md text-primary mb-4">Our Featured Programs</h2>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">Structured curriculum designed by leading Islamic scholars to help you achieve mastery at your own pace.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
{/* Tajweed Card */}
<div className="bg-white rounded-xl shadow-2xl shadow-emerald-900/5 p-8 border border-surface-container hover:-translate-y-2 transition-all duration-300 group reveal">
<div className="w-16 h-16 bg-primary-fixed/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-secondary-fixed transition-colors">
<span className="material-symbols-outlined text-primary text-3xl">auto_stories</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary mb-3">Tajweed Mastery</h3>
<p className="text-on-surface-variant mb-6">Learn the precise rules of Quranic recitation with focus on articulation and rhythm.</p>
<a className="text-secondary font-bold font-label-lg text-label-lg flex items-center gap-2 hover:gap-3 transition-all" href="#">
                        Explore Course <span className="material-symbols-outlined">chevron_right</span>
</a>
</div>
{/* Hifz Card */}
<div className="bg-white rounded-xl shadow-2xl shadow-emerald-900/5 p-8 border border-surface-container hover:-translate-y-2 transition-all duration-300 group reveal delay-100">
<div className="w-16 h-16 bg-primary-fixed/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-secondary-fixed transition-colors">
<span className="material-symbols-outlined text-primary text-3xl">psychology</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary mb-3">Quran Memorization</h3>
<p className="text-on-surface-variant mb-6">Customized Hifz plans with systematic revision techniques to preserve the Kalam of Allah.</p>
<a className="text-secondary font-bold font-label-lg text-label-lg flex items-center gap-2 hover:gap-3 transition-all" href="#">
                        Explore Course <span className="material-symbols-outlined">chevron_right</span>
</a>
</div>
{/* Arabic Card */}
<div className="bg-white rounded-xl shadow-2xl shadow-emerald-900/5 p-8 border border-surface-container hover:-translate-y-2 transition-all duration-300 group reveal delay-200">
<div className="w-16 h-16 bg-primary-fixed/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-secondary-fixed transition-colors">
<span className="material-symbols-outlined text-primary text-3xl">translate</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary mb-3">Arabic Language</h3>
<p className="text-on-surface-variant mb-6">Understand the language of the Quran. Grammar, vocabulary, and classical linguistics.</p>
<a className="text-secondary font-bold font-label-lg text-label-lg flex items-center gap-2 hover:gap-3 transition-all" href="#">
                        Explore Course <span className="material-symbols-outlined">chevron_right</span>
</a>
</div>
</div>
</section>
{/* Why Choose Us */}
<section className="py-stack-lg bg-surface-container-low">
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
<div className="reveal">
<h2 className="font-display-md text-display-md text-primary mb-8">Elevating Your Learning Experience</h2>
<div className="space-y-8">
<div className="flex gap-6">
<div className="`flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
<span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
</div>
<div>
<h4 className="font-headline-md text-headline-md text-primary mb-2">Certified Scholars</h4>
<p className="text-on-surface-variant">Our instructors are Al-Azhar graduates and Ijazah holders with years of teaching experience.</p>
</div>
</div>
<div className="flex gap-6">
<div className="`flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
<span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
</div>
<div>
<h4 className="font-headline-md text-headline-md text-primary mb-2">Flexible Scheduling</h4>
<p className="text-on-surface-variant">Learn from any time zone with 24/7 class availability to fit your busy lifestyle.</p>
</div>
</div>
<div className="flex gap-6">
<div className="`flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
<span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>person_check</span>
</div>
<div>
<h4 className="font-headline-md text-headline-md text-primary mb-2">Personalized Learning</h4>
<p className="text-on-surface-variant">One-on-one sessions tailored to your specific goals, level, and learning pace.</p>
</div>
</div>
</div>
</div>
<div className="reveal delay-200">
<Image className="rounded-3xl shadow-2xl" alt="A sophisticated digital workspace featuring a modern laptop open to an online Quran teaching platform. The room is decorated with minimalist Islamic geometry on the walls and a high-end prayer rug nearby. Soft, natural morning light streams through a window, illuminating a cup of tea and a prayer beads (tasbih). The mood is one of quiet, focused study and spiritual calm, utilizing a refined color palette of emerald and gold." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnIJ6QixlOWhiRxMQQ8uTy6gEqVfybgJ7vmXO8x9lOz0kmTCNESO83FUYdumO1EcPhHxG59RSu64hjvU9psYZoWYgSuZwE50MVUsHmLoNtEksFKt92j4i53RGb3qlTRSQyQD1C2dmhMH5W71s9jiFh259sxxNW-XrUNkNatrtYuFgcxGyf31hUlLiO80TeUOO5kX4YZNsfdJcpKOMQQtntOFoKqj0ilOjQi6n7EjoNchhYhSnsXQFicE24AHCLYUD45Y8bXS6sHK6S" width={900} height={600} unoptimized />
</div>
</div>
</section>
{/* Testimonials */}
<section className="py-stack-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
<div className="text-center mb-16 reveal">
<h2 className="font-display-md text-display-md text-primary mb-4">What Our Students Say</h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
{/* Testimonial 1 */}
<div className="glass-card p-8 rounded-2xl reveal">
<div className="flex text-secondary-fixed-dim mb-4">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
<p className="font-body-md text-body-md italic mb-8 text-on-surface">&quot;The quality of teaching here is unmatched. My teacher is patient and explains the intricacies of Tajweed so clearly. Alhamdulilah, my recitation has improved significantly in just three months.&quot;</p>
<div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-surface-container overflow-hidden">
          <Image className="w-full h-full object-cover" alt="A professional headshot of a smiling young man in his late 20s, wearing a clean white thobe. He is set against a soft-focus background of a modern Islamic library. The lighting is bright and optimistic, reflecting a clean, light-mode aesthetic with a palette of soft whites and deep greens." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1YucPAu3MMNVkxLzY5JrgSR2YsvrTXets81onBoeC-rYGltKX0kGN3fRamJGghmrBKqCUsfjo90SQ7tENxrtSHKRT2pjPQuk71xSS37cfXksMrzgav0d_22diapOjawOML3dBLwzxdBEEc0a38TFKFXCLHXWhJyEAz7N24mGQkgfpeKuuD1kn4DNCn_FdNdCN3E42Zo1Ems6Pkai5m7TmS8uKkhnhlbgvEg8CQuuwolBgNNs29ybwkumu4HELQdsaWEodtaYhsozq" width={48} height={48} unoptimized />
        </div>
<div>
<div className="font-bold text-primary">Omar Farooq</div>
<div className="text-label-md text-on-surface-variant">Student from UK</div>
</div>
</div>
</div>
{/* Testimonial 2 */}
<div className="glass-card p-8 rounded-2xl reveal delay-100">
<div className="flex text-secondary-fixed-dim mb-4">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
<p className="font-body-md text-body-md italic mb-8 text-on-surface">&quot;Finding a platform that offers such high caliber scholars online was a blessing. The interactive classes make it feel like we  in the same room. Truly a premium experience.&quot;</p>
<div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-surface-container overflow-hidden">
          <Image className="w-full h-full object-cover" alt="A professional portrait of a woman wearing a modern, elegant pastel hijab, smiling warmly at the camera. The background is a brightly lit, minimalist office space with subtle emerald accents. The mood is professional and welcoming, with a soft, airy light-mode feel." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG_3QhLMPJTd4INwM3YVCySe4tIG98G3xueWn-_YJz8S5FHrl5wLSrn5I5-KxeOmBPf_EB3JW13ioyuxuDgyBZ_zPkIuTXDCG4L7tBjhPABM2QGAlc_srBgqL-8aJnNwcBfv6E8EREHy2mzcSdKTF79XnGzpi-TNmEwf5tlwvlAyATA7fsTRbrKC5614dSvK79YMM2tcDU6RFeFFGPKV6WELmPosOnGoExHf-Z4xkQ4VKz0DEzzIMBpfJn81bPVXJ7WmkvTvSlGES9" width={48} height={48} unoptimized />
        </div>
<div>
<div className="font-bold text-primary">Sara Malik</div>
<div className="text-label-md text-on-surface-variant">Student from Canada</div>
</div>
</div>
</div>
{/* Testimonial 3 */}
<div className="glass-card p-8 rounded-2xl reveal delay-200">
<div className="flex text-secondary-fixed-dim mb-4">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
<p className="font-body-md text-body-md italic mb-8 text-on-surface">&quot;I enrolled my children in the Hifz program and I am amazed by their progress. The teachers are so encouraging and the structured approach makes memorization easy for them.&quot;</p>
<div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-surface-container overflow-hidden">
          <Image className="w-full h-full object-cover" alt="A middle-aged man with a friendly, intelligent expression, wearing a neat suit with an emerald green tie. The setting is a bright, upscale home library. The lighting is soft and flattering, emphasizing a mood of trust and academic pursuit within a premium aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsWLA4-QibJ4-QHLQiDOc0bW47W-60adyEtLqHaAm8nJhh8i_9tkTyt9tpXACEIHKj6SnqfHZd6ji2-gB4a0aIyjtM_xq9EAacZ9IxlRXcZ7cUY34yQE9sxidzbtFa9royUCUm8S-ldYe1Xd6uTLBh8v9PmkwK7TWLeCXMQD-6UXNzNQyCqnWzpLJBAOle-TXhX2K0m2lyYVIhXDZv8q_N1AQ5EbSvquorhBmyqCtOMT_-nQv03X_X43H-YLCHt9F96sVHZZpdwgJY" width={48} height={48} unoptimized />
        </div>
<div>
<div className="font-bold text-primary">Ahmed Hassan</div>
<div className="text-label-md text-on-surface-variant">Parent from USA</div>
</div>
</div>
</div>
</div>
</section>
{/* Contact CTA */}
<section className="relative py-stack-lg overflow-hidden bg-primary `overflow-hidden">
<div className="absolute inset-0 opacity-10 flex items-end justify-center mosque-silhouette pointer-events-none">
<span className="material-symbols-outlined text-[40rem] text-white">mosque</span>
</div>
<div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
<div className="reveal">
<h2 className="font-display-md text-display-md text-secondary-fixed mb-6">Ready to Start Your Spiritual Journey?</h2>
<p className="font-body-lg text-body-lg text-on-primary opacity-90 mb-10 max-w-2xl mx-auto">
                        Join thousands of students who are rediscovering the beauty of the Quran. Schedule your free assessment class today.
                    </p>
<div className="flex flex-col sm:flex-row items-center justify-center gap-4">
<button className="bg-secondary-fixed text-on-secondary-fixed px-10 py-4 rounded-full font-bold font-label-lg text-label-lg hover:scale-105 transition-transform shadow-xl shadow-black/20">
                            Book a Free Trial
                        </button>
<button className="bg-transparent border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold font-label-lg text-label-lg hover:bg-white/10 transition-colors">
                            Contact Support
                        </button>
</div>
</div>
</div>
</section>
</main>
{/* Footer */}
<footer className="bg-primary relative overflow-hidden border-t border-secondary/20">
<div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-stack-lg max-w-container-max mx-auto">
<div className="space-y-6">
<div className="flex items-center gap-3">
                <Image
                  alt="Tarteel Logo" className="h-8 w-8 filter brightness-0 invert" src="data:image/png;base64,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" width={32} height={32} />
<span className="font-headline-md text-headline-md text-secondary-fixed">Tarteel-ul-Quran</span>
</div>
<p className="text-on-primary/80 font-body-md text-body-md">
                    Leading the way in digital Islamic education through innovative pedagogy and traditional scholarship.
                </p>
</div>
<div>
<h4 className="text-secondary-fixed font-bold mb-6">Programs</h4>
<ul className="space-y-4">
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">Tajweed Mastery</a></li>
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">Hifz Program</a></li>
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">Arabic Language</a></li>
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">Islamic Studies</a></li>
</ul>
</div>
<div>
<h4 className="text-secondary-fixed font-bold mb-6">Company</h4>
<ul className="space-y-4">
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">About Us</a></li>
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">Our Scholars</a></li>
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">FAQ</a></li>
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">Careers</a></li>
</ul>
</div>
<div>
<h4 className="text-secondary-fixed font-bold mb-6">Support</h4>
<ul className="space-y-4">
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">Privacy Policy</a></li>
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">Terms of Service</a></li>
<li><a className="text-on-primary/80 hover:text-secondary-fixed transition-colors" href="#">Contact Us</a></li>
<li className="flex gap-4 pt-4">
<span className="material-symbols-outlined text-secondary-fixed cursor-pointer hover:scale-110 transition-transform">face_nod</span>
<span className="material-symbols-outlined text-secondary-fixed cursor-pointer hover:scale-110 transition-transform">mail</span>
<span className="material-symbols-outlined text-secondary-fixed cursor-pointer hover:scale-110 transition-transform">phone</span>
</li>
</ul>
</div>
</div>
<div className="border-t border-white/10 py-6 text-center">
<p className="text-on-primary/60 font-label-md text-label-md">© 2024 Tarteel-ul-Quran Academy. All Rights Reserved.</p>
          </div>
          
</footer>
      </div>
    </>
  );
}
