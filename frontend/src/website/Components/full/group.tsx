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
import { FaqItem, FaqProvider } from "../Sections/FaqItem";
import { Disclosure, DisclosureProvider } from "../Sections/Disclosure";
import { useStudy } from "../Sections/StudyContext";
export default function Full_group() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const selectedCourse = params.get("course") || "";
  const { openModal } = useStudy();
  return (
    <FaqProvider>
      <DisclosureProvider>
        <main
          style={{
            minHeight: "100vh",
            fontFamily:
              'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            background:
              "linear-gradient(160deg, rgb(240, 253, 244) 0%, rgb(220, 252, 231) 25%, rgb(232, 245, 233) 50%, rgb(200, 230, 201) 75%, rgb(240, 253, 244) 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 24px",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-15%",
              right: "-10%",
              width: "500px",
              height: "500px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(22, 163, 74, 0.12) 0%, transparent 70%)",
              pointerEvents: "none",
              zIndex: "0",
            }}
          ></div>
          <div
            style={{
              position: "absolute",
              bottom: "-20%",
              left: "-8%",
              width: "600px",
              height: "600px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(5, 150, 105, 0.1) 0%, transparent 70%)",
              pointerEvents: "none",
              zIndex: "0",
            }}
          ></div>
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "800px",
              height: "800px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(34, 197, 94, 0.06) 0%, transparent 60%)",
              pointerEvents: "none",
              zIndex: "0",
            }}
          ></div>
          <div
            style={{
              position: "relative",
              zIndex: "1",
              marginBottom: "52px",
              opacity: "1",
              transform: "translateY(0px)",
              transition: "0.8s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "rgba(255, 255, 255, 0.7)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(22, 163, 74, 0.2)",
                borderRadius: "100px",
                padding: "8px 22px",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "rgb(34, 197, 94)",
                  animation:
                    "2s ease-in-out 0s infinite normal none running blink",
                }}
              ></span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: "700",
                  color: "rgb(22, 101, 52)",
                  letterSpacing: "0.08em",
                }}
              >
                {"POCOMAT"}
              </span>
            </div>
          </div>
          <div
            style={{
              position: "relative",
              zIndex: "1",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "32px",
              maxWidth: "1120px",
              width: "100%",
            }}
          >
            <Link
              to="/computeracademy-home"
              style={{
                textDecoration: "none",
                borderRadius: "24px",
                padding: "52px 32px 44px",
                background: "rgba(255, 255, 255, 0.65)",
                backdropFilter: "blur(16px)",
                border: "1.5px solid rgba(226, 232, 240, 0.6)",
                boxShadow: "rgba(0, 0, 0, 0.06) 0px 8px 24px -8px",
                transition: "0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                transform: "translateY(0px) scale(1)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                opacity: "1",
              }}
              data-group-card="true"
            >
              <div
                style={{
                  width: "190px",
                  height: "190px",
                  borderRadius: "50%",
                  background: "rgba(240, 253, 244, 0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid rgba(226, 232, 240, 0.4)",
                  padding: "16px",
                  transition: "0.4s",
                }}
              >
                <img
                  alt="Computer Academy"
                  src="/assets/reference/ef7d7354fbc9a5.jpg"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    borderRadius: "50%",
                    filter: "brightness(0.95)",
                    transition: "filter 0.3s",
                  }}
                />
              </div>
              <h2
                style={{
                  marginTop: "28px",
                  fontSize: "21px",
                  fontWeight: "700",
                  color: "rgb(30, 41, 59)",
                  letterSpacing: "-0.02em",
                  transition: "color 0.3s",
                }}
              >
                {"Computer Academy"}
              </h2>
              <div
                style={{
                  marginTop: "16px",
                  width: "32px",
                  height: "3px",
                  borderRadius: "2px",
                  background: "rgb(226, 232, 240)",
                  transition: "0.3s",
                }}
              ></div>
            </Link>
            <Link
              to="/abroadstudy-home"
              style={{
                textDecoration: "none",
                borderRadius: "24px",
                padding: "52px 32px 44px",
                background: "rgba(255, 255, 255, 0.65)",
                backdropFilter: "blur(16px)",
                border: "1.5px solid rgba(226, 232, 240, 0.6)",
                boxShadow: "rgba(0, 0, 0, 0.06) 0px 8px 24px -8px",
                transition: "0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.12s",
                transform: "translateY(0px) scale(1)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                opacity: "1",
              }}
              data-group-card="true"
            >
              <div
                style={{
                  width: "190px",
                  height: "190px",
                  borderRadius: "50%",
                  background: "rgba(240, 253, 244, 0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid rgba(226, 232, 240, 0.4)",
                  padding: "16px",
                  transition: "0.4s",
                }}
              >
                <img
                  alt="Abroad Study"
                  src="/assets/reference/e2633c79292ed4.jpg"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    borderRadius: "50%",
                    filter: "brightness(0.95)",
                    transition: "filter 0.3s",
                  }}
                />
              </div>
              <h2
                style={{
                  marginTop: "28px",
                  fontSize: "21px",
                  fontWeight: "700",
                  color: "rgb(30, 41, 59)",
                  letterSpacing: "-0.02em",
                  transition: "color 0.3s",
                }}
              >
                {"Abroad Study"}
              </h2>
              <div
                style={{
                  marginTop: "16px",
                  width: "32px",
                  height: "3px",
                  borderRadius: "2px",
                  background: "rgb(226, 232, 240)",
                  transition: "0.3s",
                }}
              ></div>
            </Link>
            <Link
              to="/pocomatdevineers-home"
              style={{
                textDecoration: "none",
                borderRadius: "24px",
                padding: "52px 32px 44px",
                background: "rgba(255, 255, 255, 0.65)",
                backdropFilter: "blur(16px)",
                border: "1.5px solid rgba(226, 232, 240, 0.6)",
                boxShadow: "rgba(0, 0, 0, 0.06) 0px 8px 24px -8px",
                transition: "0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.24s",
                transform: "translateY(0px) scale(1)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                opacity: "1",
              }}
              data-group-card="true"
            >
              <div
                style={{
                  width: "190px",
                  height: "190px",
                  borderRadius: "50%",
                  background: "rgba(240, 253, 244, 0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px solid rgba(226, 232, 240, 0.4)",
                  padding: "16px",
                  transition: "0.4s",
                }}
              >
                <img
                  alt="Pocomat Devineers"
                  src="/assets/reference/83d967bcd38ac6.jpg"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    borderRadius: "50%",
                    filter: "brightness(0.95)",
                    transition: "filter 0.3s",
                  }}
                />
              </div>
              <h2
                style={{
                  marginTop: "28px",
                  fontSize: "21px",
                  fontWeight: "700",
                  color: "rgb(30, 41, 59)",
                  letterSpacing: "-0.02em",
                  transition: "color 0.3s",
                }}
              >
                {"Pocomat Devineers"}
              </h2>
              <div
                style={{
                  marginTop: "16px",
                  width: "32px",
                  height: "3px",
                  borderRadius: "2px",
                  background: "rgb(226, 232, 240)",
                  transition: "0.3s",
                }}
              ></div>
            </Link>
          </div>
          <footer
            style={{
              position: "relative",
              zIndex: "1",
              padding: "40px 20px 24px",
              textAlign: "center",
              opacity: "1",
              transition: "opacity 0.8s 0.5s",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "rgba(148, 163, 184, 0.3)",
                margin: "0px auto 16px",
              }}
            ></div>
            <p
              style={{
                fontSize: "12px",
                color: "rgb(148, 163, 184)",
                letterSpacing: "0.04em",
              }}
            >
              {"© 2026 POCOMAT"}
            </p>
          </footer>
          <style>
            {
              "\n        @keyframes blink {\n          0%, 100% { opacity: 1; }\n          50% { opacity: 0.4; }\n        }\n      "
            }
          </style>
        </main>
      </DisclosureProvider>
    </FaqProvider>
  );
}
