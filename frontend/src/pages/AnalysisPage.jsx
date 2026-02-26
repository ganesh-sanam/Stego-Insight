import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, FileImage, Loader2, CheckCircle2, AlertCircle, ArrowLeft, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const AnalysisPage = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [status, setStatus] = useState("idle"); // idle, loading, success, error
    const [result, setResult] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [showCharts, setShowCharts] = useState(false);

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith("image/")) {
                setErrorMessage("Please select a valid image file.");
                return;
            }
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            setResult(null);
            setStatus("idle");
            setErrorMessage("");
            setShowCharts(false);
        }
    };

    const clearSelection = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        setResult(null);
        setStatus("idle");
        setShowCharts(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const handleAnalyze = async () => {
        if (!selectedFile) return;

        setStatus("loading");
        setErrorMessage("");

        const formData = new FormData();
        formData.append("file", selectedFile);

        try {
            const response = await fetch("http://localhost:8000/analyze/", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error("Failed to reach the analysis pipeline.");
            }

            const data = await response.json();
            setResult(data);
            setStatus("success");
        } catch (err) {
            console.error(err);
            setStatus("error");
            setErrorMessage(err.message || "An unexpected error occurred during analysis.");
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col items-center pt-8 pb-20 px-4 sm:px-6">

            <div className="w-full max-w-4xl mb-8 flex justify-start">
                <Button variant="ghost" onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Info
                </Button>
            </div>

            <div className="w-full max-w-4xl space-y-8">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold tracking-tight">Check Image for Steganography</h1>
                    <p className="text-muted-foreground">Upload an image to inspect for hidden data using the backend ML models.</p>
                </div>

                {/* Upload Section */}
                <Card className="glass relative overflow-hidden border-primary/20">
                    <CardContent className="p-8">
                        {!selectedFile ? (
                            <div
                                className="border-2 border-dashed border-muted-foreground/30 rounded-xl p-12 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <UploadCloud className="h-12 w-12 text-primary mb-4" />
                                <h3 className="text-xl font-semibold mb-2">Click to Upload</h3>
                                <p className="text-sm text-muted-foreground">Supported formats: PNG, JPG, JPEG, TIFF</p>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleFileSelect}
                                />
                            </div>
                        ) : (
                            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                                <div className="w-full md:w-1/2 rounded-xl overflow-hidden border border-border bg-card flex items-center justify-center p-2">
                                    <img src={previewUrl} alt="Preview" className="max-h-64 object-contain rounded-lg" />
                                </div>
                                <div className="w-full md:w-1/2 space-y-6">
                                    <div>
                                        <h3 className="text-lg font-medium flex items-center">
                                            <FileImage className="mr-2 h-5 w-5 text-primary" />
                                            {selectedFile.name}
                                        </h3>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                    </div>

                                    <div className="flex space-x-4">
                                        <Button
                                            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                                            onClick={handleAnalyze}
                                            disabled={status === "loading"}
                                        >
                                            {status === "loading" ? (
                                                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
                                            ) : (
                                                "Check Image"
                                            )}
                                        </Button>
                                        <Button variant="outline" onClick={clearSelection} disabled={status === "loading"}>
                                            Clear
                                        </Button>
                                    </div>

                                    {status === "error" && (
                                        <div className="flex items-center text-destructive bg-destructive/10 p-3 rounded-md text-sm border border-destructive/20">
                                            <AlertCircle className="h-4 w-4 mr-2" />
                                            {errorMessage}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Results Section */}
                {status === "loading" && (
                    <Card className="glass border-primary/40 animate-pulse">
                        <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                            <Loader2 className="h-10 w-10 text-primary animate-spin" />
                            <p className="text-lg font-medium">Extracting Features & Running Models...</p>
                            <p className="text-sm text-muted-foreground">This may take a few moments depending on image size.</p>
                        </CardContent>
                    </Card>
                )}

                {status === "success" && result && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h2 className="text-2xl font-bold flex items-center">
                            <CheckCircle2 className="mr-3 h-6 w-6 text-green-500" /> Analysis Complete
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Prediction Summary */}
                            <Card className={`glass md:col-span-2 ${result.prediction === "STEGO" ? "border-destructive/50" : "border-green-500/50"}`}>
                                <CardHeader>
                                    <CardTitle>Final Verdict</CardTitle>
                                    <CardDescription>Primary model classification</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-4xl font-black tracking-tight flex flex-col gap-2">
                                        <span className={result.prediction === "STEGO" ? "text-destructive" : "text-green-500"}>
                                            {result.prediction === "STEGO" ? "STEGANOGRAPHY DETECTED" : "CLEAN IMAGE"}
                                        </span>
                                        {result.confidence && (
                                            <span className="text-xl font-normal text-muted-foreground">
                                                Confidence: {(result.confidence * 100).toFixed(2)}%
                                            </span>
                                        )}
                                    </div>
                                    <div className="mt-6">
                                        <Button
                                            variant="outline"
                                            className="w-full text-primary border-primary/50 hover:bg-primary/10"
                                            onClick={() => setShowCharts(!showCharts)}
                                        >
                                            <BarChart3 className="mr-2 h-4 w-4" />
                                            {showCharts ? "Hide Visualizations" : "Tap for Visualizations"}
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Charts Section */}
                            {showCharts && (
                                <Card className="glass border-primary/20 md:col-span-2 animate-in fade-in slide-in-from-top-4">
                                    <CardHeader>
                                        <CardTitle className="text-xl">Data Visualization</CardTitle>
                                        <CardDescription>Detailed statistical breakdown of the AI analysis</CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-6">

                                        <div className="flex flex-col items-center bg-muted/20 p-6 rounded-xl border border-border w-full">
                                            <h4 className="text-sm font-semibold mb-4">Probability Distribution</h4>
                                            <div className="h-64 w-full max-w-md mx-auto">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <PieChart>
                                                        <Pie
                                                            data={[
                                                                { name: 'STEGO Prob.', value: result.confidence * 100 },
                                                                { name: 'CLEAN Prob.', value: (1 - result.confidence) * 100 }
                                                            ]}
                                                            cx="50%"
                                                            cy="50%"
                                                            innerRadius={70}
                                                            outerRadius={90}
                                                            paddingAngle={5}
                                                            dataKey="value"
                                                            stroke="none"
                                                        >
                                                            <Cell fill="hsl(var(--destructive))" />
                                                            <Cell fill="#22c55e" /> {/* green-500 */}
                                                        </Pie>
                                                        <Tooltip
                                                            formatter={(value) => `${value.toFixed(2)}%`}
                                                            contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                                                        />
                                                    </PieChart>
                                                </ResponsiveContainer>
                                            </div>
                                            <div className="flex gap-8 text-sm font-medium justify-center mt-4 w-full">
                                                <span className="flex items-center"><div className="w-3 h-3 rounded-full bg-destructive mr-2"></div> Stego</span>
                                                <span className="flex items-center"><div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div> Clean</span>
                                            </div>
                                        </div>

                                    </CardContent>
                                </Card>
                            )}

                            {/* Top Influencing Features */}
                            {result.top_features && result.top_features.length > 0 && (
                                <Card className="glass border-primary/20 md:col-span-2">
                                    <CardHeader>
                                        <CardTitle>Top 5 Influencing Features</CardTitle>
                                        <CardDescription>Features that contributed most to this prediction</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {result.top_features.map((feature, idx) => (
                                                <div key={idx} className="bg-muted/30 p-3 rounded-lg border border-border flex justify-between items-center">
                                                    <span className="text-sm font-medium">{feature.feature}</span>
                                                    <span className="text-xs font-mono bg-background px-2 py-1 rounded">
                                                        {feature.influence_score.toFixed(4)}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Advanced LLM Explanation */}
                            <Card className="glass border-primary/20 md:col-span-2">
                                <CardHeader>
                                    <CardTitle>AI Analysis Details</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="bg-muted/30 p-6 rounded-lg border border-border space-y-4 text-sm whitespace-pre-wrap leading-relaxed">
                                        {/* Render raw result if structured nicely, or stringify */}
                                        {typeof result.llm_explanation === 'string'
                                            ? result.llm_explanation
                                            : JSON.stringify(result, null, 2)
                                        }
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default AnalysisPage;
