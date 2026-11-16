import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  X, 
  CheckCircle2, 
  RotateCcw, 
  Info,
  CalendarCheck,
  ShoppingBag,
  Camera
} from 'lucide-react';
import { Product, VirtualTryOnModel, ClothingSize } from '../../types';
import { TRY_ON_MODELS } from '../../data/mockData';

interface VirtualTryOnStudioProps {
  product: Product;
  onClose: () => void;
  onProceedToReserve: (product: Product, size: ClothingSize, color: string) => void;
  onProceedToOrder: (product: Product, size: ClothingSize, color: string) => void;
}

export const VirtualTryOnStudio: React.FC<VirtualTryOnStudioProps> = ({
  product,
  onClose,
  onProceedToReserve,
  onProceedToOrder
}) => {
  const [selectedModel, setSelectedModel] = useState<VirtualTryOnModel>(TRY_ON_MODELS[0]);
  const [selectedSize, setSelectedSize] = useState<ClothingSize>(product.variants[0]?.size || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product.variants[0]?.colorName || 'Default');
  
  const [userUploadedPhoto, setUserUploadedPhoto] = useState<string | null>(null);

  const [isGenerating, setIsGenerating] = useState<boolean>(true);
  const [generationStep, setGenerationStep] = useState<number>(0);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [fitScore, setFitScore] = useState<number>(94);

  const STEPS = [
    'Scanning body keypoints & silhouette...',
    'Warping fabric texture to shoulder & chest angles...',
    'Synthesizing realistic lighting, shadows & folds...',
    'Rendering high-fidelity try-on result!'
  ];

  useEffect(() => {
    setIsGenerating(true);
    setGenerationStep(0);

    const t1 = setTimeout(() => setGenerationStep(1), 500);
    const t2 = setTimeout(() => setGenerationStep(2), 1100);
    const t3 = setTimeout(() => setGenerationStep(3), 1700);
    const t4 = setTimeout(() => {
      setIsGenerating(false);
      const score = Math.floor(91 + Math.random() * 7);
      setFitScore(score);
    }, 2200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [selectedModel, selectedSize, selectedColor, userUploadedPhoto]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUserUploadedPhoto(url);
    }
  };

  const activeBaseImage = userUploadedPhoto || selectedModel.imageUrl;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150 text-slate-900">
        
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <span>FitFind AI Virtual Try-On Studio</span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  CV Neural Drape v2.4
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Visualizing <strong className="text-slate-800">{product.name}</strong> on your selected profile
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Studio Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
          
          {/* Left Canvas */}
          <div className="lg:col-span-7 p-6 flex flex-col items-center justify-center bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200 relative select-none">
            
            <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
              
              {isGenerating ? (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-white/95 backdrop-blur-xs p-6 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center mb-3">
                    <Sparkles className="w-6 h-6 text-indigo-600 animate-spin" style={{ animationDuration: '4s' }} />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">
                    Synthesizing Garment Fit
                  </h4>
                  <p className="text-xs text-slate-500 font-mono mb-4 h-5">
                    {STEPS[generationStep]}
                  </p>
                  
                  <div className="w-48 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-slate-900 transition-all duration-300"
                      style={{ width: `${((generationStep + 1) / STEPS.length) * 100}%` }}
                    />
                  </div>
                </div>
              ) : null}

              {/* Base Model (Before) */}
              <img
                src={activeBaseImage}
                alt="Original Model"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* AI Try-On Result (After) */}
              <div 
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
              >
                <img
                  src={activeBaseImage}
                  alt="Try-On Layer"
                  className="w-full h-full object-cover filter contrast-105"
                />
                
                {/* Floating garment visual preview overlay */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-48 sm:w-56 rounded-xl overflow-hidden shadow-xl border border-white/40 backdrop-blur-xs">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-36 sm:h-44 object-cover mix-blend-multiply filter contrast-110"
                  />
                  <div className="p-2 bg-white/95 text-[10px] text-center text-slate-800 border-t border-slate-100">
                    <span className="font-bold">{product.name}</span>
                    <span className="block text-indigo-600 font-mono font-medium">Draped to {selectedSize}</span>
                  </div>
                </div>
              </div>

              {/* Interactive Divider Line / Handle */}
              <div 
                className="absolute top-0 bottom-0 w-0.5 bg-white z-20 pointer-events-none shadow-md"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold shadow border-2 border-white pointer-events-auto cursor-ew-resize">
                  ⇆
                </div>
              </div>

              {/* Slider Input */}
              <input
                type="range"
                min={0}
                max={100}
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-ew-resize z-20 w-full h-full"
                title="Drag left/right to compare before and after"
              />

              {/* Labels */}
              <div className="absolute bottom-3 left-3 z-10 px-2 py-0.5 rounded-md bg-white/90 text-[10px] font-bold text-slate-700 uppercase border border-slate-200">
                Original Model
              </div>
              <div className="absolute bottom-3 right-3 z-10 px-2 py-0.5 rounded-md bg-slate-900 text-[10px] font-bold text-white uppercase flex items-center gap-1 shadow-xs">
                <Sparkles className="w-2.5 h-2.5" />
                AI Try-On Result
              </div>
            </div>

            <p className="text-[11px] text-slate-500 mt-3">
              Drag slider left / right to compare original vs AI try-on preview
            </p>

            {!isGenerating && (
              <div className="mt-3 px-4 py-2 rounded-xl bg-white border border-slate-200 flex items-center gap-4 text-xs shadow-2xs">
                <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Fit Score: {fitScore}%</span>
                </div>
                <span className="text-slate-300">|</span>
                <span className="text-slate-600">
                  Recommended: <strong className="text-slate-900">Size {selectedSize}</strong> for {selectedModel.bodyType}
                </span>
              </div>
            )}

          </div>

          {/* Right Controls */}
          <div className="lg:col-span-5 p-6 flex flex-col justify-between bg-white overflow-y-auto">
            <div>
              
              <div className="pb-4 mb-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {product.brand}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-sm font-black text-slate-950 mt-0.5">
                    {product.basePriceEgp} EGP
                  </p>
                </div>
              </div>

              {/* Step 1: Select Model */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    1. Choose Body Model
                  </label>
                  {userUploadedPhoto && (
                    <button
                      onClick={() => setUserUploadedPhoto(null)}
                      className="text-[11px] text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer font-semibold"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset to Presets
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-4 gap-2 mb-3">
                  {TRY_ON_MODELS.map(model => (
                    <button
                      key={model.id}
                      onClick={() => {
                        setUserUploadedPhoto(null);
                        setSelectedModel(model);
                        setSelectedSize(model.standardSize);
                      }}
                      className={`relative rounded-xl overflow-hidden aspect-[3/4] border-2 transition-all cursor-pointer ${
                        !userUploadedPhoto && selectedModel.id === model.id
                          ? 'border-slate-900 scale-102 shadow-xs'
                          : 'border-slate-200 opacity-60 hover:opacity-100 hover:border-slate-300'
                      }`}
                    >
                      <img
                        src={model.imageUrl}
                        alt={model.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-1 bg-white/95 text-[9px] text-center font-bold text-slate-900 truncate">
                        {model.name.split(' ')[0]}
                      </div>
                    </button>
                  ))}
                </div>

                <label className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-dashed border-slate-300 hover:border-slate-500 bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer transition-all">
                  <Camera className="w-4 h-4 text-slate-600" />
                  <span>{userUploadedPhoto ? 'Change Uploaded Photo' : 'Upload Your Own Snapshot'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Step 2: Choose Garment Size */}
              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  2. Select Size
                </label>
                <div className="flex gap-2">
                  {product.variants.map(variant => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedSize(variant.size)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold font-mono transition-all border cursor-pointer ${
                        selectedSize === variant.size
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {variant.size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Choose Color */}
              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  3. Color: <span className="text-slate-900 normal-case">{selectedColor}</span>
                </label>
                <div className="flex gap-2">
                  {product.variants.map(variant => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedColor(variant.colorName)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedColor === variant.colorName
                          ? 'border-slate-900 bg-slate-100 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: variant.colorHex }}
                      />
                      <span>{variant.colorName}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 flex items-start gap-2 mb-4">
                <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                <span>
                  Visual drape demonstration powered by fashion AI. Customer photos are processed in temporary memory and never stored.
                </span>
              </div>

            </div>

            {/* Direct Purchase Actions */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onProceedToReserve(product, selectedSize, selectedColor)}
                  className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Reserve & Pick Up</span>
                </button>

                <button
                  onClick={() => onProceedToOrder(product, selectedSize, selectedColor)}
                  className="py-3 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order & Deliver</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
