
import React, { useState, useCallback } from 'react';
import { ENHANCEMENT_OPTIONS } from './constants';
import { EnhancementOption, OriginalImage } from './types';
import { enhanceImage } from './services/geminiService';
import Loader from './components/Loader';
import ImageUploader from './components/ImageUploader';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<OriginalImage | null>(null);
  const [enhancedImage, setEnhancedImage] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<EnhancementOption>('hq');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (image: OriginalImage) => {
    setOriginalImage(image);
    setEnhancedImage(null);
    setError(null);
  };

  const handleEnhanceClick = useCallback(async () => {
    if (!originalImage) {
      setError("Please upload an image first.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setEnhancedImage(null);

    try {
      const [header, base64Data] = originalImage.dataUrl.split(',');
      const mimeType = header.match(/:(.*?);/)?.[1] || 'image/png';
      
      const result = await enhanceImage(base64Data, mimeType, selectedOption);
      setEnhancedImage(result);
    } catch (err: any) {
      setError(err.message || "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, selectedOption]);

  const ImagePlaceholder: React.FC<{ title: string }> = ({ title }) => (
    <div className="w-full aspect-square bg-dark-card border-2 border-dark-border rounded-lg flex flex-col justify-center items-center animate-fade-in">
       <div className="w-full h-full bg-shimmer" style={{ background: 'linear-gradient(to right, #1f2937 0%, #374151 50%, #1f2937 100%)', backgroundSize: '2000px 100%' }} />
       <span className="absolute text-lg font-semibold text-gray-400">{title}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-bg text-gray-200 p-4 sm:p-8 flex flex-col items-center">
      <header className="w-full max-w-7xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
          AI Photo Enhancer
        </h1>
        <p className="mt-2 text-lg text-gray-400">
          Transform your photos into high-resolution masterpieces with a single click.
        </p>
      </header>

      <main className="w-full max-w-7xl flex flex-col lg:flex-row gap-8">
        {/* Controls Section */}
        <div className="w-full lg:w-1/3 bg-dark-card border border-dark-border rounded-xl p-6 shadow-lg flex flex-col gap-6 h-fit animate-fade-in">
          <div>
            <h2 className="text-lg font-semibold text-white mb-2">1. Upload Your Image</h2>
            <ImageUploader onImageUpload={handleImageUpload} originalImage={originalImage} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-3">2. Choose Enhancement</h2>
            <div className="grid grid-cols-2 gap-3">
              {ENHANCEMENT_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedOption(option.id)}
                  className={`p-3 rounded-lg text-left transition-all duration-200 ${selectedOption === option.id ? 'bg-brand-secondary text-white ring-2 ring-brand-light' : 'bg-gray-700 hover:bg-gray-600'}`}
                >
                  <span className="font-semibold block">{option.label}</span>
                  <span className="text-xs text-gray-300 block">{option.description}</span>
                </button>
              ))}
            </div>
          </div>
          
          <button
            onClick={handleEnhanceClick}
            disabled={!originalImage || isLoading}
            className="w-full flex items-center justify-center gap-2 bg-brand-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-secondary transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-50 text-lg"
          >
            <SparklesIcon className="h-6 w-6" />
            {isLoading ? 'Enhancing...' : 'Enhance Image'}
          </button>
          
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
        </div>

        {/* Results Section */}
        <div className="w-full lg:w-2/3 relative">
          {isLoading && <Loader />}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-center text-gray-400">Original</h3>
              {originalImage ? (
                <img src={originalImage.dataUrl} alt="Original" className="w-full h-auto object-contain rounded-lg border-2 border-dark-border animate-fade-in" />
              ) : (
                <ImagePlaceholder title="Original Image" />
              )}
            </div>
             <div>
              <h3 className="text-xl font-semibold mb-3 text-center text-gray-400">Enhanced</h3>
              {enhancedImage ? (
                <div className="animate-fade-in">
                    <img src={enhancedImage} alt="Enhanced" className="w-full h-auto object-contain rounded-lg border-2 border-brand-secondary" />
                    <a
                        href={enhancedImage}
                        download={`enhanced-${originalImage?.file.name || 'image.png'}`}
                        className="mt-4 w-full block bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors duration-300 text-center"
                    >
                        Download Enhanced Image
                    </a>
                </div>
              ) : (
                <ImagePlaceholder title="AI Enhanced Result" />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
