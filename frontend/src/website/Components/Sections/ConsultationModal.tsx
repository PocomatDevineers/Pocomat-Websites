"use client";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "@/lib/router";
import { useEffect, useState } from "react";
import { ManagedCollection } from "../../content/ContentProvider";
import { ReferenceIcon } from "../Common/Icon";
import { Button } from "../Common/Button";
import { ReferenceForm, Input, Textarea, Select } from "../Forms/RequestForm";
import { SubmitButton } from "../Forms/RequestForm";
export function ConsultationModal({
  modalTitle,
  closeModal,
}: {
  modalTitle: string;
  closeModal: () => void;
}) {
  const { pathname } = useLocation();
  // Saved as a seat booking: which button was clicked, and what kind of booking it is.
  const bookingType = pathname.includes("-language")
    ? "language"
    : pathname.includes("-preparation")
      ? "test-prep"
      : "consultation";
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", listener);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", listener);
      document.body.style.overflow = old;
    };
  }, [closeModal]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-green-800 to-emerald-900 text-white p-6 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight">
              {modalTitle}
            </h3>
            <p className="text-xs text-green-100 mt-1">
              {"Fill in your details to reserve your spot."}
            </p>
          </div>
          <Button
            className="text-white/60 hover:text-white"
            onClick={closeModal}
            type="button"
            aria-label="Close consultation"
          >
            <ReferenceIcon name="b461876bbf8265" />
          </Button>
        </div>
        <ReferenceForm kind="consultation" className="p-6 space-y-4">
          <>
            <input type="hidden" name="course" value={modalTitle} />
            <input type="hidden" name="bookingType" value={bookingType} />
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {"Full Name*"}
              </label>
              <div className="relative">
                <ReferenceIcon name="afababd3bb92fd" />
                <Input
                  name="fullName"
                  required={true}
                  placeholder="Enter Your Name"
                  className="w-full text-sm pl-10 pr-4 py-2.5 border border-slate-300 rounded-xl"
                  type="text"
                  defaultValue=""
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {"Phone Number*"}
              </label>
              <div className="relative">
                <ReferenceIcon name="87aec0bff0efd3" />
                <Input
                  name="phone"
                  required={true}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={10}
                  placeholder="98XXXXXXXX"
                  className="w-full text-sm pl-10 pr-4 py-2.5 border border-slate-300 rounded-xl"
                  type="tel"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {"Email Address*"}
              </label>
              <div className="relative">
                <ReferenceIcon name="e119672f2ff2eb" />
                <Input
                  name="email"
                  required={true}
                  placeholder="your@email.com"
                  className="w-full text-sm pl-10 pr-4 py-2.5 border border-slate-300 rounded-xl"
                  type="email"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {"Your Location"}
              </label>
              <div className="relative">
                <ReferenceIcon name="d2539c18a04518" />
                <Input
                  name="location"
                  placeholder="City, District"
                  className="w-full text-sm pl-10 pr-4 py-2.5 border border-slate-300 rounded-xl"
                  type="text"
                  defaultValue=""
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {"Preferred Batch"}
              </label>
              <Select
                name="preferredTime"
                className="w-full text-sm px-4 py-2.5 border border-slate-300 rounded-xl bg-white"
              >
                <option value="Morning">{"Morning Batch"}</option>
                <option value="Day">{"Day Batch"}</option>
                <option value="Evening">{"Evening Batch"}</option>
              </Select>
            </div>
            <div className="pt-2 flex gap-3 justify-end">
              <Button
                type="button"
                className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-xl"
                onClick={closeModal}
                aria-label="Close consultation"
              >
                {"Cancel"}
              </Button>
              <SubmitButton
                type="submit"
                className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-5 py-2 rounded-xl text-xs font-bold uppercase"
              >
                {"Confirm Booking"}
              </SubmitButton>
            </div>
          </>
        </ReferenceForm>
      </div>
    </div>
  );
}
