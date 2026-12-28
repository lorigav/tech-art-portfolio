"use client";
import React, { FormEvent, useState } from 'react'
import Image from 'next/image'
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const BioPage = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setLoading(true);
    try {
      const response = await fetch("/api", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: firstName,
          lastName: lastName,
          email: email,
          message: message,
        }),
      });
      if (response.ok) {
        setFirstName("");
        setLastName("");
        setEmail("");
        setMessage("");
        toast.success("Message sent successfully!", {
          position: toast.POSITION.TOP_CENTER
        });
      } else {
        toast.error(`Error sending message: ${response.statusText}`, {
          position: toast.POSITION.TOP_CENTER
        });
      }
    } catch (error) {
      toast.error(`Error sending message: ${error}`, {
        position: toast.POSITION.TOP_CENTER
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-5/6 mx-auto pt-8'>
      <div className="flex flex-col items-center gap-6">
        <div className="flex w-full flex-col gap-6 md:flex-row md:items-stretch">
          <div className="card w-full bg-base-100 shadow-xl md:w-1/3">
            <figure>
              <Image src="/images/profile1.jpg" alt="" className="h-auto w-full" width={150} height={150} />
            </figure>
          </div>
          <div className="card w-full bg-base-100 shadow-xl md:flex-1">
            <div className="card-body text-justify">
              <h2 className="card-title">About Me</h2>
              <p>Hello! My name is Lori Gavia and I am a recent grad from Cal Poly San Luis Obispo, where I studied Liberal Arts and Engineering with concentrations in Computer Graphics and Animation.
                I have worked on all aspects of the 3D pipeline, (texturing, rigging, animation, etc), while specializing in asset creation. Working in cross-disciplinary teams in college has allowed me to use these skills to create visually immersive
                and entertaining games and videos. Passionate about digital media and creative spaces in general, I love to see the work other people have done and am continuing to learn and grow as a technical artist.
              </p>
            </div>
          </div>
        </div>
        <div className="card w-full bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Get in Touch</h2>
            <form onSubmit={handleFormSubmit}>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Name *</span>
                </div>
                <div className="flex space-x-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="input input-bordered w-full max-w-xs"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="input input-bordered w-full max-w-xs"
                  />
                </div>
              </label>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Email *</span>
                </div>
                <input
                  type="text"
                  placeholder="example@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input input-bordered w-full max-w-xs"
                />
              </label>
              <label className="form-control">
                <div className="label">
                  <span className="label-text">Message *</span>
                </div>
                <textarea
                  className="textarea textarea-bordered h-24"
                  placeholder="Type your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </label>
              <div className="card-actions justify-end py-5">
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? <span>Submitting<span className="loading loading-dots loading-xs ml-2">\</span></span> : 'Submit'}
                </button>
                <ToastContainer />
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BioPage