'use client';
import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Nav from "@/Components/Nav";
import Footer from "@/Components/Footer";
import Song from "@/Components/Song";
import { useNews } from '@/app/Context/NewsContext';

const AddNewsModal = dynamic(() => import('./ModalNewAdd'));
const AddMenuModalAll = dynamic(() => import('./MenuAdd'));

const LayoutComponent = ({ children }) => {
    const [openModalAll, setOpenModalAll] = useState(false);
    const [hasOpenedAdminMenu, setHasOpenedAdminMenu] = useState(false);
    const [hasOpenedNewsModal, setHasOpenedNewsModal] = useState(false);
    const { openModal: openNewsModal } = useNews();

    useEffect(() => {
        if (openModalAll) setHasOpenedAdminMenu(true);
    }, [openModalAll]);

    useEffect(() => {
        if (openNewsModal) setHasOpenedNewsModal(true);
    }, [openNewsModal]);

  return (
    <div>
        <div className={`flex flex-col items-center w-full`}>
        
            <Nav openModalAll={openModalAll} setOpenModalAll={setOpenModalAll}/>
            {children}
            <Song />
            {hasOpenedNewsModal && <AddNewsModal />}
            {hasOpenedAdminMenu && (
                <AddMenuModalAll
                    open={openModalAll}
                    onClose={() => setOpenModalAll(false)}
                />
            )}
            <Footer/>
                
        </div>
    </div>
  );
};

export default LayoutComponent;
