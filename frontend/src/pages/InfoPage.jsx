import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, EyeOff, Search, Cpu, ArrowRight } from "lucide-react";

const InfoPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center pb-20">
      
      {/* Hero Section */}
      <section className="w-full max-w-6xl px-6 pt-24 pb-16 flex flex-col items-center text-center space-y-8 mt-10">
        <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4 transition-all hover:bg-primary/20 cursor-default">
          <Shield className="mr-2 h-4 w-4" />
          Advanced Steganalysis Platform
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl">
          Expose Hidden Data with <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Precision</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
          Our machine-learning model analyzes images to detect subtle manipulations caused by digital Steganography. Uncover what's hidden in plain sight.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-8">
          <Button 
            size="lg" 
            className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full shadow-[0_0_20px_rgba(0,255,255,0.4)] transition-all hover:scale-105"
            onClick={() => navigate("/analyze")}
          >
            Try Model Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Information Cards */}
      <section className="w-full max-w-6xl px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        <div className="col-span-full mb-6">
          <h2 className="text-3xl font-bold text-center">Understanding Steganography</h2>
          <p className="text-center text-muted-foreground mt-4 max-w-2xl mx-auto">
            Steganography is the practice of concealing a file, message, image, or video within another file, message, image, or video.
          </p>
        </div>

        <Card className="glass border-primary/20 hover:border-primary/50 transition-colors">
          <CardHeader>
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <EyeOff className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Least Significant Bit (LSB)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              The most common technique. It changes the last bit of pixel values to hide data. It causes minimal visual distortion but leaves detectable statistical artifacts in the image.
            </p>
          </CardContent>
        </Card>

        <Card className="glass border-purple-500/20 hover:border-purple-500/50 transition-colors">
          <CardHeader>
            <div className="h-12 w-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
              <Search className="h-6 w-6 text-purple-400" />
            </div>
            <CardTitle>Pixel Value Differencing (PVD)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Embeds data by analyzing the difference between adjacent pixels. It hides more data in "busy" or complex areas of an image, making it harder to detect visually.
            </p>
          </CardContent>
        </Card>

        <Card className="glass border-green-500/20 hover:border-green-500/50 transition-colors">
          <CardHeader>
            <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
              <Cpu className="h-6 w-6 text-green-400" />
            </div>
            <CardTitle>Advanced Spatial (WOW & HILL)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Wavelet Obtained Weights (WOW) and High-pass, Low-pass, and Low-pass (HILL) are adaptive algorithms. They target noisy regions of an image to embed data, minimizing detectability against modern analyzers.
            </p>
          </CardContent>
        </Card>

      </section>

    </div>
  );
};

export default InfoPage;
