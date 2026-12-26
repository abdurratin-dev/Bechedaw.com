"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Store, FileText, Info, UploadCloud, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { createSellerData, updateSellerData } from "@/lib/actions/api/seller/api";
import { authClient } from "@/lib/auth-client";
import ApplicationSuccessPage from "@/components/ui/successAplication";
import { getUserData } from "@/lib/actions/api/user/api";
import AlreadyApplied from "@/components/ui/aplicationSubmited";
// Assuming you are using sonner for toasts

// 1. Zod Schema matching your Mongoose Schema validation
const sellerFormSchema = z.object({
  businessName: z
    .string()
    .min(3, "Business name must be at least 3 characters")
    .max(120, "Business name cannot exceed 120 characters"),
  businessDescription: z
    .string()
    .min(20, "Description must be at least 20 characters")
    .max(1000, "Description cannot exceed 1000 characters"),
  nidOrDocument: z.string().min(1, "NID or Document link is required"),
});

type SellerFormData = z.infer<typeof sellerFormSchema>;

export default function BecomeSellerPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success,setSuccess] = useState(false)
  const [submited , setSubmited] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SellerFormData>({
    resolver: zodResolver(sellerFormSchema),
  });

  useEffect(()=>{
    async function getData(){
      const response = await getUserData("/sellers/seller-applications/me")
      if(response.data){
        setSubmited(true)
      }
    }
    getData()
  },[])
  // 2. Handle Form Submission
  const {data : session , error} = authClient.useSession()
  const user = session?.user
  const onSubmit = async (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget)
      const data = Object.fromEntries(formData.entries())
      data.userId = user?.id || ""
      const update = await updateSellerData(`/users`,data)
      const res = await createSellerData("/sellers/seller-applications",data)
      // Optional: Redirect or show success state
    } catch (error) {
    } finally {
      setIsSubmitting(false);
      setSuccess(true)
    }
  };

  if(success){
    return <ApplicationSuccessPage />
  }

  if(submited){
    return <AlreadyApplied />
  }

  return (
    <div className="min-h-screen bg-muted py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-100 text-teal-700 mb-4">
            <Store size={32} />
          </div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            Become a Verified Seller
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Join the Bechedaw community and start selling your pre-owned goods securely.
            Your application will be reviewed by our admin team within 24-48 hours.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl shadow-xl border border-border/70 overflow-hidden"
        >
          <div className="p-8 sm:p-10">
            <form onSubmit={onSubmit} className="space-y-8">
              
              {/* Business Name Field */}
              <div className="space-y-2">
                <label htmlFor="businessName" className="block text-sm font-semibold text-foreground/80">
                  Business / Shop Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground/70">
                    <Store size={18} />
                  </div>
                  <input
                    type="text"
                    id="businessName"
                    {...register("businessName")}
                    placeholder="e.g., Rahim's Electronics"
                    className={`block w-full pl-10 pr-3 py-3 border ${
                      errors.businessName ? "border-red-300 focus:ring-red-500" : "border-input focus:ring-teal-500"
                    } rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
                  />
                </div>
                {errors.businessName && (
                  <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                    <AlertCircle size={14} /> {errors.businessName.message}
                  </p>
                )}
              </div>

              {/* Business Description Field */}
              <div className="space-y-2">
                <label htmlFor="businessDescription" className="block text-sm font-semibold text-foreground/80">
                  Business Description <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute top-3 left-3 pointer-events-none text-muted-foreground/70">
                    <Info size={18} />
                  </div>
                  <textarea
                    id="businessDescription"
                    rows={4}
                    {...register("businessDescription")}
                    placeholder="Tell us what kind of products you sell and your experience..."
                    className={`block w-full pl-10 pr-3 py-3 border ${
                      errors.businessDescription ? "border-red-300 focus:ring-red-500" : "border-input focus:ring-teal-500"
                    } rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition-all resize-none`}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Min 20 characters</span>
                  <span>{1000 - (typeof (register("businessDescription") as any)?.current?.value?.length === "number" ? (register("businessDescription") as any)?.current?.value?.length || 0 : 0)} chars left</span>
                </div>
                {errors.businessDescription && (
                  <p className="text-sm text-red-600 flex items-center gap-1 mt-1">
                    <AlertCircle size={14} /> {errors.businessDescription.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-semibold py-3.5 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Submitting Application...
                    </>
                  ) : (
                    <>
                      <UploadCloud size={20} />
                      Submit Seller Application
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
          
          {/* Footer Note */}
          <div className="bg-muted px-8 py-4 border-t border-border/70 text-center">
            <p className="text-sm text-muted-foreground">
              By submitting this form, you agree to our{" "}
              <a href="#" className="text-teal-700 hover:underline font-medium">Terms of Service</a>{" "}
              and{" "}
              <a href="#" className="text-teal-700 hover:underline font-medium">Seller Policy</a>.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}