import { motion } from "framer-motion";
import { Mic, Library, Wand2, Mail, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@assets/generated_images/abstract_sound_waves_flowing_into_an_open_book_shape,_glowing_blue_and_purple_neon_lights,_dark_background,_3d_render..png";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Mic className="w-5 h-5 text-background" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">OnlyVoices</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Voices</a>
            <a href="#" className="hover:text-primary transition-colors">Library</a>
            <a href="#" className="hover:text-primary transition-colors">Pricing</a>
          </div>
          <Button variant="outline" className="hidden md:flex border-primary/20 hover:bg-primary/10 hover:text-primary">
            Sign In
          </Button>
        </div>
      </nav>

      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-100px)]">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8 relative z-10"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Now in Beta
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold leading-[1.1]">
              Your Audiobooks,<br />
              <span className="text-gradient">Your Voices</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              Transform your audiobook experience. Choose from celebrity voices, train custom voices, and listen to your favorite books in the voice you love.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 text-base shadow-[0_0_30px_-5px_hsl(217,91%,60%,0.5)]">
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 h-12 px-8 text-base">
                View Library
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-8 border-t border-white/5 space-y-4">
              <p className="text-sm text-muted-foreground font-medium">Or continue with</p>
              <div className="flex flex-wrap gap-3">
                <Button variant="secondary" className="gap-2 bg-[#4285F4]/10 text-[#4285F4] hover:bg-[#4285F4]/20 border border-[#4285F4]/20">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="currentColor"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="currentColor"/></svg>
                  Google
                </Button>
                <Button variant="secondary" className="gap-2 bg-white/5 hover:bg-white/10 border border-white/10">
                  <Github className="w-4 h-4" />
                  GitHub
                </Button>
                <Button variant="secondary" className="gap-2 bg-white/5 hover:bg-white/10 border border-white/10">
                  <Mail className="w-4 h-4" />
                  Email
                </Button>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full mix-blend-screen animate-pulse" />
            <div className="relative z-10 animate-float">
               <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl glass-panel">
                 <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                 <img 
                   src={heroImage} 
                   alt="Abstract 3D sound waves transforming into a book" 
                   className="w-full h-auto object-cover"
                 />
                 
                 {/* Floating UI Elements on top of image */}
                 <div className="absolute bottom-8 left-8 right-8 z-20 space-y-3">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-black/60 backdrop-blur-md border border-white/10">
                      <div className="h-10 w-10 rounded bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <Mic size={20} />
                      </div>
                      <div className="flex-1">
                         <div className="h-2 w-24 bg-white/20 rounded mb-1.5"></div>
                         <div className="h-1.5 w-16 bg-white/10 rounded"></div>
                      </div>
                      <div className="flex gap-0.5 items-end h-6">
                        {[1, 3, 2, 5, 3, 4, 2, 1].map((h, i) => (
                           <motion.div 
                             key={i}
                             animate={{ height: [h*2, h*4, h*2] }}
                             transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                             className="w-1 bg-primary rounded-full"
                           />
                        ))}
                      </div>
                    </div>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="container mx-auto px-6 py-24">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Mic className="w-8 h-8 text-indigo-400" />,
                title: "Celebrity Voices",
                desc: "Choose from a library of celebrity voices to narrate your audiobooks."
              },
              {
                icon: <Wand2 className="w-8 h-8 text-pink-400" />,
                title: "Custom Voices",
                desc: "Train your own voice models from audio uploads or YouTube videos."
              },
              {
                icon: <Library className="w-8 h-8 text-cyan-400" />,
                title: "Your Library",
                desc: "Connect your Audible account and transform your entire collection."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors duration-300 h-full">
                  <CardContent className="p-8 space-y-4">
                    <div className="p-3 w-fit rounded-xl bg-white/5 border border-white/5">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      
      <footer className="border-t border-white/5 py-12 bg-background">
        <div className="container mx-auto px-6 text-center text-muted-foreground text-sm">
          <p>© 2024 OnlyVoices. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
