import React, { useState } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';
import { NavPage } from './types';

interface NewOrderFormProps {
  onNavigate: (page: NavPage) => void;
  onOrderCreated: (order: { product: string; quantity: number; supplier: string }) => void;
}

type FormState = 'idle' | 'processing' | 'success';

const PROCESSING_STEPS = [
  'Validating inputs…',
  'Connecting to SAP…',
  'Processing workflow…',
  'Finalizing order…',
];

export const NewOrderForm: React.FC<NewOrderFormProps> = ({ onNavigate, onOrderCreated }) => {
  const [formState, setFormState] = useState<FormState>('idle');
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [supplier, setSupplier] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [orderId] = useState('ORD-2024-PH-00847');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!product.trim()) newErrors.product = 'Product name is required';
    if (!quantity.trim()) newErrors.quantity = 'Quantity is required';
    else if (isNaN(Number(quantity)) || Number(quantity) <= 0) newErrors.quantity = 'Enter a valid quantity';
    if (!supplier.trim()) newErrors.supplier = 'Supplier is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    setFormState('processing');
    setProgress(0);
    setCurrentStep(0);

    // Progress bar
    let prog = 0;
    const progressInterval = setInterval(() => {
      prog += 1.5;
      if (prog >= 100) {
        setProgress(100);
        clearInterval(progressInterval);
      } else {
        setProgress(prog);
      }
    }, 45);

    // Steps
    PROCESSING_STEPS.forEach((_, i) => {
      setTimeout(() => {
        setCurrentStep(i);
      }, i * 700);
    });

    setTimeout(() => {
      clearInterval(progressInterval);
      setProgress(100);
      setFormState('success');
      onOrderCreated({ product, quantity: Number(quantity), supplier });
    }, 3200);
  };

  const handleReset = () => {
    setProduct('');
    setQuantity('');
    setSupplier('');
    setFormState('idle');
    setProgress(0);
    setCurrentStep(0);
    setErrors({});
  };

  const inputStyle = (error?: string) => ({
    width: '100%',
    padding: '11px 14px',
    borderRadius: '10px',
    border: `1.5px solid ${error ? '#ef4444' : 'rgba(45,37,64,0.15)'}`,
    fontFamily: 'Space Grotesk',
    fontSize: '14px',
    color: '#2d2540',
    backgroundColor: '#fff',
    outline: 'none',
    transition: 'all 200ms ease',
    boxSizing: 'border-box' as const,
  });

  if (formState === 'success') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
        <div
          className="animate-scale-in"
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '15px',
            padding: '48px 40px',
            boxShadow: '0 5px 20px rgba(100,80,140,0.1), 0 10px 36px rgba(0,0,0,0.05)',
            maxWidth: '480px',
            width: '100%',
            textAlign: 'center',
          }}
        >
          {/* Check icon */}
          <div
            className="animate-scale-in"
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'rgba(5, 150, 105, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
            }}
          >
            <CheckCircle size={32} color="#059669" />
          </div>

          <h2 style={{ fontFamily: 'Space Grotesk', fontSize: '22px', fontWeight: 700, color: '#2d2540', marginBottom: '8px' }}>
            Order Successfully Created
          </h2>

          {/* SAP Badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: '5px', backgroundColor: 'rgba(5, 150, 105, 0.1)', marginBottom: '24px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#059669' }} />
            <span style={{ fontFamily: 'Space Grotesk', fontSize: '12px', fontWeight: 600, color: '#059669' }}>SAP Updated</span>
          </div>

          {/* Order details */}
          <div style={{ backgroundColor: 'rgba(124,58,237,0.04)', borderRadius: '10px', padding: '20px', marginBottom: '24px', textAlign: 'left' }}>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontFamily: 'Space Grotesk', fontSize: '11px', fontWeight: 500, color: 'rgba(45,37,64,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Order ID</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '14px', fontWeight: 500, color: '#7C3AED' }}>{orderId}</div>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontFamily: 'Space Grotesk', fontSize: '11px', fontWeight: 500, color: 'rgba(45,37,64,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Timestamp</div>
              <div style={{ fontFamily: 'Space Grotesk', fontSize: '13px', color: '#2d2540' }}>{new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '11px', fontWeight: 500, color: 'rgba(45,37,64,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Product</div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 500, color: '#2d2540' }}>{product}</div>
              </div>
              <div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '11px', fontWeight: 500, color: 'rgba(45,37,64,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Quantity</div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 500, color: '#2d2540' }}>{quantity} units</div>
              </div>
              <div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '11px', fontWeight: 500, color: 'rgba(45,37,64,0.5)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Supplier</div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 500, color: '#2d2540' }}>{supplier}</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => onNavigate('orders')}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '10px',
                border: '1.5px solid rgba(45,37,64,0.15)',
                backgroundColor: 'transparent',
                fontFamily: 'Space Grotesk',
                fontSize: '14px',
                fontWeight: 600,
                color: '#2d2540',
                cursor: 'pointer',
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(45,37,64,0.04)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              View in Orders
            </button>
            <button
              onClick={handleReset}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: '#7C3AED',
                fontFamily: 'Space Grotesk',
                fontSize: '14px',
                fontWeight: 600,
                color: '#ffffff',
                cursor: 'pointer',
                transition: 'all 200ms ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#6d28d9'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#7C3AED'}
            >
              Submit Another Order
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div style={{ maxWidth: '480px', width: '100%' }}>
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontFamily: 'Space Grotesk', fontSize: '28px', fontWeight: 700, color: '#2d2540', marginBottom: '6px' }}>
            New Order
          </h1>
          <p style={{ fontFamily: 'Space Grotesk', fontSize: '14px', color: 'rgba(45,37,64,0.55)' }}>
            Submit a procurement request via AI-driven SAP workflow
          </p>
        </div>

        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '15px',
            boxShadow: '0 5px 20px rgba(100,80,140,0.1), 0 10px 36px rgba(0,0,0,0.05)',
            overflow: 'hidden',
          }}
        >
          {/* Form header */}
          <div style={{ padding: '28px 32px 0' }}>
            <h3 style={{ fontFamily: 'Space Grotesk', fontSize: '17px', fontWeight: 600, color: '#2d2540', marginBottom: '4px' }}>
              Order Details
            </h3>
            <p style={{ fontFamily: 'Space Grotesk', fontSize: '13px', color: 'rgba(45,37,64,0.55)', marginBottom: '24px' }}>
              Fill in the procurement information below
            </p>
          </div>

          {formState === 'processing' ? (
            /* Processing state */
            <div style={{ padding: '0 32px 32px' }}>
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                {/* Spinner */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                  <Loader2 size={40} color="#7C3AED" className="animate-spin-smooth" />
                </div>

                {/* Current step */}
                <div
                  key={currentStep}
                  className="animate-fade-up"
                  style={{ fontFamily: 'Space Grotesk', fontSize: '15px', fontWeight: 600, color: '#2d2540', marginBottom: '6px' }}
                >
                  {PROCESSING_STEPS[currentStep]}
                </div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '13px', color: 'rgba(45,37,64,0.55)', marginBottom: '24px' }}>
                  AI is processing your order through SAP…
                </div>

                {/* Step dots */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
                  {PROCESSING_STEPS.map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: i === currentStep ? '20px' : '8px',
                        height: '8px',
                        borderRadius: '4px',
                        backgroundColor: i <= currentStep ? '#7C3AED' : 'rgba(124,58,237,0.2)',
                        transition: 'all 300ms ease',
                      }}
                    />
                  ))}
                </div>

                {/* Progress bar */}
                <div style={{ height: '6px', backgroundColor: 'rgba(124,58,237,0.15)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${progress}%`,
                      backgroundColor: '#7C3AED',
                      borderRadius: '3px',
                      transition: 'width 50ms linear',
                    }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                  <span style={{ fontFamily: 'Space Grotesk', fontSize: '11px', color: 'rgba(45,37,64,0.4)' }}>Processing</span>
                  <span style={{ fontFamily: 'Space Grotesk', fontSize: '11px', color: '#7C3AED', fontWeight: 600 }}>{Math.round(progress)}%</span>
                </div>
              </div>
            </div>
          ) : (
            /* Form fields */
            <div style={{ padding: '0 32px 32px' }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 600, color: '#2d2540', display: 'block', marginBottom: '6px' }}>
                  Product Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Amoxicillin 500mg"
                  value={product}
                  onChange={(e) => { setProduct(e.target.value); if (errors.product) setErrors(prev => ({ ...prev, product: '' })); }}
                  style={inputStyle(errors.product)}
                  onFocus={(e) => { e.target.style.borderColor = '#7C3AED'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.product ? '#ef4444' : 'rgba(45,37,64,0.15)'; e.target.style.boxShadow = 'none'; }}
                />
                {errors.product && <span style={{ fontFamily: 'Space Grotesk', fontSize: '12px', color: '#ef4444', marginTop: '4px', display: 'block' }}>{errors.product}</span>}
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 600, color: '#2d2540', display: 'block', marginBottom: '6px' }}>
                  Quantity (units)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 5000"
                  value={quantity}
                  onChange={(e) => { setQuantity(e.target.value); if (errors.quantity) setErrors(prev => ({ ...prev, quantity: '' })); }}
                  style={inputStyle(errors.quantity)}
                  onFocus={(e) => { e.target.style.borderColor = '#7C3AED'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.quantity ? '#ef4444' : 'rgba(45,37,64,0.15)'; e.target.style.boxShadow = 'none'; }}
                />
                {errors.quantity && <span style={{ fontFamily: 'Space Grotesk', fontSize: '12px', color: '#ef4444', marginTop: '4px', display: 'block' }}>{errors.quantity}</span>}
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ fontFamily: 'Space Grotesk', fontSize: '13px', fontWeight: 600, color: '#2d2540', display: 'block', marginBottom: '6px' }}>
                  Supplier
                </label>
                <input
                  type="text"
                  placeholder="e.g. PharmaCorp Global"
                  value={supplier}
                  onChange={(e) => { setSupplier(e.target.value); if (errors.supplier) setErrors(prev => ({ ...prev, supplier: '' })); }}
                  style={inputStyle(errors.supplier)}
                  onFocus={(e) => { e.target.style.borderColor = '#7C3AED'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = errors.supplier ? '#ef4444' : 'rgba(45,37,64,0.15)'; e.target.style.boxShadow = 'none'; }}
                />
                {errors.supplier && <span style={{ fontFamily: 'Space Grotesk', fontSize: '12px', color: '#ef4444', marginTop: '4px', display: 'block' }}>{errors.supplier}</span>}
              </div>

              <button
                onClick={handleSubmit}
                style={{
                  width: '100%',
                  padding: '13px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: '#7C3AED',
                  fontFamily: 'Space Grotesk',
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 200ms ease',
                  letterSpacing: '0.02em',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#6d28d9';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(124,58,237,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#7C3AED';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.97)'}
                onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Submit to AI →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
