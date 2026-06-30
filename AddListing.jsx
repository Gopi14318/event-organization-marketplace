import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import axios from 'axios';

const PageContainer = styled.div` width: 100%; display: flex; flex-direction: column; align-items: center; padding: 20px; `;
const MainCard = styled.div` background: #fff; width: 100%; max-width: 1250px; border-radius: 12px; box-shadow: 0 4px 25px rgba(0,0,0,0.1); padding: 50px; `;
const SectionTitle = styled.h2` color: #800020; border-bottom: 2px solid #fdf2f4; padding-bottom: 15px; margin-bottom: 25px; `;
const TwoColumnGrid = styled.div` display: grid; grid-template-columns: 1fr 1fr; gap: 30px; @media (max-width: 900px) { grid-template-columns: 1fr; } `;
const Input = styled.input` width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; margin-bottom: 15px; `;
const ActionBtn = styled.button` padding: 15px 35px; border-radius: 8px; border: none; font-weight: bold; cursor: pointer; background: ${props => props.primary ? '#800020' : '#eee'}; color: ${props => props.primary ? 'white' : '#333'}; transition: 0.3s; &:hover { opacity: 0.9; } `;

const AddListing = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [showGroupModal, setShowGroupModal] = useState(false);

    // Grouping Data as per your requirements
    const groupDetails = {
        G1: ["Photography", "Video Graphy", "Editing", "AI Video", "Shorts Editing", "Video Invitations", "Album Printing", "Photos Printing", "Banners", "Sticker Printing"],
        G2: ["Stage Decor", "Venue Decor", "Decor Items", "Flowers"],
        G4: ["Haarathi Plates", "Pelli Butta", "Terachela"],
        G5: ["Jewelery Items", "Thread Bangles"]
    };

    const groupMap = {};
    Object.keys(groupDetails).forEach(g => {
        groupDetails[g].forEach(cat => groupMap[cat] = g);
    });

    const [formData, setFormData] = useState(() => {
        const saved = localStorage.getItem('vendor_form_progress');
        return saved ? JSON.parse(saved) : {
            ownerName: '', aadhar: '', phone: '', businessName: '', businessAddress: '', gender: 'Male',
            categoryType: '', mainCategory: '', subCategories: []
        };
    });

    useEffect(() => {
        localStorage.setItem('vendor_form_progress', JSON.stringify(formData));
    }, [formData]);

    const handleCategorySelect = (cat, type) => {
        const group = groupMap[cat] || null;
        setFormData({ ...formData, mainCategory: cat, categoryType: type, subCategories: [cat] });
        if (group) setShowGroupModal(true); 
        else setStep( step === 2 ? 3 : step );
    };

    const toggleSub = (sub) => {
        setFormData(prev => ({
            ...prev,
            subCategories: prev.subCategories.includes(sub) 
                ? prev.subCategories.filter(s => s !== sub) 
                : [...prev.subCategories, sub]
        }));
    };

    const handleSubmit = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const finalPayload = {
                ...formData,
                vendorId: user?._id,
                categoryGroup: groupMap[formData.mainCategory] || ''
            };
            const res = await axios.post('http://localhost:5000/api/vendor/add-listing', finalPayload);
            if (res.data.success) {
                alert("🎉 Listing Submitted Successfully!");
                localStorage.removeItem('vendor_form_progress');
                navigate('/vendor');
            }
        } catch (err) {
            alert("Submission failed. Please check backend connection.");
        }
    };

    return (
        <PageContainer>
            <div style={{ width: '100%', maxWidth: '1250px', display: 'flex', justifyContent: 'flex-start', marginBottom: '20px' }}>
                {step > 1 && <ActionBtn onClick={() => setStep(step - 1)}>⬅️ Back</ActionBtn>}
            </div>

            <MainCard>
                {step === 1 && (
                    <TwoColumnGrid>
                        <div>
                            <SectionTitle>Step 1: Identity & Security</SectionTitle>
                            <label>Owner Name</label><Input value={formData.ownerName} onChange={e=>setFormData({...formData, ownerName:e.target.value})} />
                            <label>Aadhar Number</label><Input placeholder="12 Digit Aadhar" value={formData.aadhar} onChange={e=>setFormData({...formData, aadhar:e.target.value})} />
                            <label>Phone Number</label><Input value={formData.phone} onChange={e=>setFormData({...formData, phone:e.target.value})} />
                        </div>
                        <div>
                            <label>Business Name</label><Input value={formData.businessName} onChange={e=>setFormData({...formData, businessName:e.target.value})} />
                            <label>Business Address</label><Input value={formData.businessAddress} onChange={e=>setFormData({...formData, businessAddress:e.target.value})} />
                            <label>Gender</label>
                            <select style={{width:'100%', padding:'12px', marginBottom:'15px', borderRadius:'8px'}} value={formData.gender} onChange={e=>setFormData({...formData, gender:e.target.value})}>
                                <option value="Male">Male</option><option value="Female">Female</option>
                            </select>
                            <ActionBtn primary style={{width:'100%'}} onClick={() => setStep(2)}>Continue to Categories</ActionBtn>
                        </div>
                    </TwoColumnGrid>
                )}

                {step === 2 && (
                    <TwoColumnGrid>
                        <div style={{ border: '1px solid #ddd', padding: '25px', borderRadius: '15px' }}>
                            <h3 style={{color:'#800020'}}>Services Category</h3>
                            {["Photography", "Catering", "Travells", "Stage Decor", "DJ", "Video Editing", "Shorts Editing", "AI Invitations"].map(c => (
                                <ActionBtn key={c} style={{ width: '100%', marginBottom: '10px' }} onClick={() => handleCategorySelect(c, 'Service')}>{c}</ActionBtn>
                            ))}
                        </div>
                        <div style={{ border: '1px solid #ddd', padding: '25px', borderRadius: '15px' }}>
                            <h3 style={{color:'#800020'}}>Products Category</h3>
                            {["Return Gifts", "Haarathi Plates", "Pelli Butta", "Flowers", "Jewelery Items", "Thread Bangles"].map(c => (
                                <ActionBtn key={c} style={{ width: '100%', marginBottom: '10px' }} onClick={() => handleCategorySelect(c, 'Product')}>{c}</ActionBtn>
                            ))}
                        </div>
                    </TwoColumnGrid>
                )}

                {showGroupModal && (
                    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                        <div style={{ background: '#fff', padding: '40px', borderRadius: '20px', maxWidth: '600px', textAlign: 'center' }}>
                            <h3 style={{color: '#800020'}}>Choose related categories from {groupMap[formData.mainCategory]}:</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', margin: '20px 0', justifyContent: 'center' }}>
                                {groupDetails[groupMap[formData.mainCategory]]?.map(sub => (
                                    <label key={sub} style={{ padding: '10px 15px', border: '1px solid #ccc', borderRadius: '8px', cursor: 'pointer', background: formData.subCategories.includes(sub) ? '#800020' : '#fff', color: formData.subCategories.includes(sub) ? '#fff' : '#333' }}>
                                        <input type="checkbox" style={{ display: 'none' }} checked={formData.subCategories.includes(sub)} onChange={() => toggleSub(sub)} /> {sub}
                                    </label>
                                ))}
                            </div>
                            <ActionBtn primary onClick={() => { setShowGroupModal(false); setStep(3); }}>Confirm & Next</ActionBtn>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div style={{ textAlign: 'center' }}>
                        <SectionTitle>Final Review</SectionTitle>
                        <p><b>Business:</b> {formData.businessName}</p>
                        <p><b>Main Category:</b> {formData.mainCategory}</p>
                        <p><b>Selected Skills:</b> {formData.subCategories.join(', ')}</p>
                        <ActionBtn primary onClick={handleSubmit}>Final Submit</ActionBtn>
                    </div>
                )}
            </MainCard>
        </PageContainer>
    );
};

export default AddListing;