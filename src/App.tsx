import React, { useState, useMemo } from 'react';
import { Search, Calendar, User, BookOpen, ExternalLink, Download } from 'lucide-react';

interface Lecture {
  date: string;
  subject: string;
  teacher: string;
  chapter: string;
  url: string;
}

const lecturesData: Lecture[] = [
  { date: '03-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Iupac and Isomerism', url: 'https://api.zoom.us/rec/share/A6j338D54nFlZolXgs_M1lxulA2X6EWJ53EWFafWailkDJfr5ksO9aENiNxregiV.mDgByxM2gwtDrwvu' },
  { date: '03-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/AeVvUA2QjITuyLXouznUELxqHAGakxwvp1lZYk5V6WFt1KsxhFUUupsw2UhyM5rh.ofMPQihM0qwb9FX_' },
  { date: '03-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/e_aB1KgT5cMHejATvOsbv-hc6YoXAgXunYLQzjC5jc2cSAAmEIntV4dB_mRs6NsR.g1HDXsdQqib6ExOC' },
  { date: '03-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/p5Uv15Kw8A-ipkaPBHTsngeoZXH7SloLkLiyawn2BceZVlMOooObzQx3fs_XOHwU.m22f6cx_35Yv6GWR' },
  { date: '04-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/_37YhV5onymOddp3zNpV-k1wjgOwW4HGlNg1bH-AdidYw8EdMBcwHkLso7AifNrX.zr7Au6WhwTHeJLUD' },
  { date: '04-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/F17KrvimqJ02Ws3_D8kPUXlgUs3SGLSshvWsqwmOAonX7E-5CfqyHxrbSxYwIfjG.Qc7IwuATccH_tods' },
  { date: '04-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/dt3F4IaZbHgOGq-FFVaTINyPCkGjhiWRJj-yTmglBl5kxdg2Z937msj7vhG4laQm.28dc6FYO47STw1V0' },
  { date: '04-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/OJSQStSNQGbNF_GmR8js0Wb8KeqgH6K21p8M6ffwHLapSOKQeQ-wtDebQ6KKNzyv.YHASxCVtft7rz3OO' },
  { date: '05-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Iupac and Isomerism', url: 'https://api.zoom.us/rec/share/oVvTIKx1QGO6QqmMS3ElS1ONmp3ohJS-GCAPzLcYbs09QKvWP7xIRWSriLtZFHA_.M7-x0d0RYXozRA2B' },
  { date: '05-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/YzC5zXkL--T2Z8p4e9HH9-djIReuVLGOUu_lB7HAToJ7dXmidMZ3RFtsohU6k8uT.L1HPsXdGi2hn0J_W' },
  { date: '05-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/XD4LnSsraKf8JGN81EOzPptoNeaebtgAp8zokRs8oy66i7Wo3ioUIUT_k0ueTzG2.cmn7uiBy57qB4vwD' },
  { date: '05-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/PHl32ym0wa8qLvFVSy3RSsOLUlp20Gl7hxUqYq2PK7Ta477Eqaiai-W72Z07PjEr.t98nl7ReL9a-Y29p' },
  { date: '06-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Iupac and Isomerism', url: 'https://api.zoom.us/rec/share/DLbO0UYYF9HUfy4IcfYV463mLzgmqEUsx3Mewex305E1N_6VmtAbhZ0u8wyi7ehe.2xVIFoAr4h5i122V' },
  { date: '06-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/e-6FuQzY-DO5FQ1L4L-4RXefHlKbc5XPYhWIBXhFPGg_1DB9nqpjuTfZsb6nalPU.9CTTxFnIyzcvp8Y7' },
  { date: '06-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/ceFSiHx6GIHeDq5mBdZJwLtruPtsdy5Tq167BMTw19en7Bq6Ie1CcPcR7xwXK__C._LrxL3BnwU3fUSML' },
  { date: '06-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/Pul5VFQklA9q1IR1Y0Pxe0dZ7_MbXmgJ65ynFE2MuPL_XOWBCIddCsBvFheH2B54.Zf5N9AsAgxFn9ng-' },
  { date: '08-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/jpOkiIgRE-U1S5CixB9WyxPTWZh_HD49NA7HI2XYYBk_IhT6S2P8AZTlT44mgpwM.LP2ouyZdN31BXgNY' },
  { date: '08-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/BUY-MJW45QIXCZrB6aYKx4wAvfEymDgr7Z-anKfttVG6iXiH7_CCd_4BftrRB2P2.s907W0wAKrXHDCTT' },
  { date: '08-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/0N6T1dOrjHjlS-nr_8VYNBVw6n8hDMAQS6g9RSNxI1V5bGPJQCBivcUzuudLykve.dUkXeNnQfLIuPLXN' },
  { date: '08-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/EdvauhEiJlfFuqetV3Mslu_NxBEo9_BWN1lJYqIkqhjhLfbSS-Q0az3zL8eyT7Nx.qMiuIRRGd3BXLO4b' },
  { date: '09-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Iupac and Isomerism', url: 'https://api.zoom.us/rec/share/Mkq11LfZO1IZHpARwTk0iY6I9tODThngJdnekHiALy_ZBmfQp04rkBAj5ePnezus.yNofqWCzylPDt1p5' },
  { date: '09-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/4VAXuvuf4Hr9wEUZWZppB1Nm6Q4McQNS_AJ1XQfAXJfSlzBUuyQa_lPUELyths69.6uBqeypGU6h6Z6tZ' },
  { date: '09-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/8KhdrVosT3JqFSsh4Ibnjhl0IwTkLNSI3ieFszJRIDalDsPLy128BzEhT2rRjvvX.30e3nRstQLIwTl1b' },
  { date: '09-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/eZdmxBmOJLwwhF7lEzRCxHq0aQTf-S7vhMEdNMeR24xZdHGj14uThERe_4KDyvwC.UeazL0Suqm3KaLwp' },
  { date: '10-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Iupac and Isomerism', url: 'https://api.zoom.us/rec/share/o_ERDG6s8KNXwOfIdLtzXGV4m8brxxC6jf-tydLTSwT8DO_HacsJ0OkjMFxKVTy8.VOIiiXmZn5b6yDg9' },
  { date: '10-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/5VDZW2OhA5uZRe1pmxUqNIeIExahc9Ewlt_Pv4pQ098n7zZ2vWFfPGGdumK-H4q0.hQ25fKTB_Rgv2BV1' },
  { date: '10-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/kkUF93ARJ9xr2Ow4GIm02UX2vXP9dVuST86MocJ2OpxmdWmF9BtF1oyGXRbYob8Q.o2IrF3KSiph7Wzss' },
  { date: '10-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/3CwddB26TAgmRQokNBFYzEs-cqklr77qDrh0QV5pR5LqIx1oucIvYkyUx6DfhWY.NYIlkgRpYqEiuyTz' },
  { date: '12-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/TER4i_Pbj-UBuUJI3N1_gY81vlPYpzopWePb8YvrDx1AGi8k54M2QjAaAgM-0vBq.OV1DIKg_FzeIh_Ts' },
  { date: '12-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/VdIDIY7MlXF039hhcP67hKaxtau7uEA3_Pqpx5Fum39f7u2NC57HFDmWkB1VrPpz.L-FUiGSoB4uKk0b9' },
  { date: '12-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/J1Z_53aZnxTDrkNWP-XLP1i37h6FNWDybQNXY-x520KMGrCth9YWd2hanLW5L2Xt.CHsd-SImLUPFwjKM' },
  { date: '12-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/cLCjrxUlPKvpobiMlJjHHq35B9UZYXrnfb7ncuyu92jlTcAiNX7Dh5hLS_yc2Zh2.TPGgTtaplnhFUxBq' },
  { date: '12-01-2024', subject: 'Physics', teacher: 'VIKRANT_DIXIT', chapter: 'Doubt Session | Ray Optics & Optical Instruments', url: 'https://api.zoom.us/rec/share/E5AYypUtflwlzrwVaO6jMLZaTtinn8jdzrc1LImEji__bcke-vLFYHNNwtxYlAt-.lNwczus6dRM2NHRY' },
  { date: '12-01-2024', subject: 'Botany', teacher: 'SUNIL_KUMAR_SAINI', chapter: 'Doubt Session | Molecular Basis Of Inheritance', url: 'https://api.zoom.us/rec/share/nEf5fU_k8Oe4Bgn0EoZSFC43WjypmN4v-zPCYbBrqPP1x7nLSKDifTA0IoXyUxsC.7moWKPS9S5uz_pl2' },
  { date: '12-01-2024', subject: 'Physical Chemistry', teacher: 'GOURAV_BALANA', chapter: 'Doubt Session | Chemical Kinetics', url: 'https://api.zoom.us/rec/share/YgJWKAhLcuLkgpgRBBy_SgZ3MDXaJ6k_9XvHFPI_YlYIqWQT5DoGD9dAma42Qvig.tLI4u3586dhQNRes' },
  { date: '13-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Iupac and Isomerism', url: 'https://api.zoom.us/rec/share/Gq_VcH-exHlj8xBDhcU29_laM9H3w1BrJyLr5JYc1iV_SbaFuLrfvmyep_6XgULo.90zwOVLnVy2jYUDB' },
  { date: '13-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/tOFkLmSbu4U0Ew1g_cKl-Ca0s-DHR7C2kFbPXehfqae_PA2g_aKEmp2Lw_SV7hp0.FoB5zDWSkSAOGdm7' },
  { date: '13-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/5WzkEWqs1QLGgH6x_G__EtnamwsOqi4jxubcHQ_QivNa6fqd_g1nlTSipNtpNWeF.w2yLwNUFvL3ZASCM' },
  { date: '13-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/qsCVl6OLb_u2qbolPEYtPNeDoFS9LsL6vVOKF5tKt-a8uBUbTId5KSaeudpSh6YW.HE71ssej1me5CuSN' },
  { date: '15-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Iupac and Isomerism', url: 'https://api.zoom.us/rec/share/ZhjUB9VFQi9OEV9tLYniYzF1AFbN71qEN7vVLLP00e_zIc6H31yhkKAVIM_Ti3YY.6SdtlY902Scl1_8U' },
  { date: '15-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/TCdUgNJ7S-gfKI2z9evlAxX6MevwG7aYPOoAQP_suRA-QXb1rzbMlJhQoA-a4ekd.sLt8RfIoC-EIFfzV' },
  { date: '15-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/Z_BZKcpAWCQpX2t0LJxDm7QfALJh1dk9rmCusJEPLi-F99FEEIZORcd1K6N1oeyO.m8RHLIbInYN2qGgK' },
  { date: '15-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/m8XKIKSqxxoe8QKMh3LRCvgrgRxCmz3_01FJ64fc1oG3uYrq2K3JZue2i3U6oEiF.LMLDkB5KRHmhkMKI' },
  { date: '16-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/FWgywkSBGXkleZXc_EKwideEn5aP-mGRuiNuJlIx7-n-6HhOYNdZu8mWOqBI3xqz.Xto9Z_LMfnKpWb3g' },
  { date: '16-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/WDupJADfPMDAVcueLL_NerAT6v16jS9u87jkWDo5g7teJytsq9mA7Q0a_fL9YMHU.0YPCl4xXP3b7Xvkx' },
  { date: '16-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/AuwEx1iD2fqtphmrPKaUvlmaWc4uinYjxQtuIk2hqZOqAPtz4Mo-oipLoyzAn8Cu.mx---VH-inYnAiRg' },
  { date: '16-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/aCPW_6glbhcTvNkBLP1pVwywfhef-1YwUsTSgjdtQTeVwGecdXQXSlHroxwdG1Q.qOZFkfWlrYfobbJI' },
  { date: '17-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Iupac and Isomerism', url: 'https://api.zoom.us/rec/share/7PRgKIQhBX8tBpSc5ikC8Xu1J6bOvbfwW-j-f5MTR-Q2X-Ml_Ng6DNkXqqu53PWx.I9nhpEaLpgDsgEtD' },
  { date: '17-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/JiBuX0w-8oNVi_AOtImid-AHU61YItOMx-kIpngRdfADwn480_yHLu9_EliIxGjf.0q4vRkPowaPCvIOf' },
  { date: '17-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/QRTS1zIlIAxabuSpVOeg7pY7Xwt8Xaba0VdWJXXSMjM1rAyiXwyEJAsZ7K1Ddw.dVRBtGPTTTP_M2uB' },
  { date: '17-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/EvzF2zUNHfH0PoSYoCI5HezQzjNbF_RWOa5w1gdc516FBNYv6kHPhwBEYaldQwlY.5JO7jk309gz3eKTs' },
  { date: '19-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Isomerism', url: 'https://api.zoom.us/rec/share/_hN8CpFt71-vYvbQjt-mh1LGnM-s9cWqMBhmz0y9BPe9S7H5fxrtASAvmmJLf5or.mMU0218VnjeJx_va' },
  { date: '19-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/u9lBMfpPDRNSm_Fpzw_m9KsaEwr3W4YuVcCBhP_r9Eb_nvkXNcdaaIT__HHmK9zb.0vaVRt5W531PEmMd' },
  { date: '19-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/RGjx-93PTYEwrdvuMppuqKw3vcOmNvJJQ_VqZ4M_8ERyPBTaPFmknxxK_qIrzPYQ.1XL2lemuDV0xaShv' },
  { date: '19-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/VtQsSMdECKVKXTmRkFFvaFHZMxowS5Dqf8urV4s7FGROmJk-TfQa59S4PMvy_EFq.JAd_ORh42tyHLZCE' },
  { date: '19-01-2024', subject: 'Zoology', teacher: 'HARSHIT_MAHESHWARI', chapter: 'Doubt Session | Human Health & Disease', url: 'https://api.zoom.us/rec/share/ZHrcGP-VFvB9mHjQZwqpD9_H4N7C5Z9s0zz3C_s1KudtXuBCoTs6laonLoDeYxHY.hM5aGpfxyWPU6H7x' },
  { date: '19-01-2024', subject: 'Organic Chemistry', teacher: 'PRABHAKAR_SHARMA', chapter: 'Doubt Session | Iupac & Isomerism', url: 'https://api.zoom.us/rec/share/N1-oeIVV-WCV61mD24iXXKih6zgMIvHLeVZZN9UCmebzDUfEhnSRditcIb8s6E06.pgkL8ADjbREmpYqm' },
  { date: '19-01-2024', subject: 'Physics', teacher: 'PURUSHOTTAM_RAWAT', chapter: 'Doubt Session | Electrostatics', url: 'https://api.zoom.us/rec/share/4E4XUhcF934XNys3zAcDMUied9RkbyB5JnI5S3e5kpxQ2N8H5ZbZwqcGSeXi01k.1NYpzSCSe3h5C_sX' },
  { date: '20-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/Ua2cbKt9W33acVzN-qV3qiZcU2QWAoou--qo_R83fTlhGqTNS-AniZiCEL2PMNC2.KU9N0swp9IKbvUan' },
  { date: '20-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/K9u_AFRXUtyVEuswu1m8YdXWo8zoD-cvhva-wYTAFVEeNtmg8mW9u4de_VPd05Nr.Snk713c_sfC1a5fQ' },
  { date: '20-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/GN3Zth-eDOnG10tBknBh5eahke7xYYon3De4hU8FI5RoEn0vmJEpq4Mqmb6lHY7D.2C5jUKd-mlSOa61r' },
  { date: '20-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/wNOH__YzhgozyVmM8eaz7eZlZnfskCv_VhyvO-ZiLXbCm5OSNG8PoX13isUiHJte.PBdRTa3d8qQFKYqY' },
  { date: '22-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Isomerism', url: 'https://api.zoom.us/rec/share/Y0MgWnTmUbcNsqni5EV3O8sCllY75YihciISute7uy9IjEq3xUurBDP749mRjDdg.L_pl7qlRm4f_NNWs' },
  { date: '22-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/4JjfloFGX_hQSsUEsQA5YOHV2IOx3zWYH9AlFcTN7JtwcExwkhc49cRbMvrmbSCc.lEpp43HuhXItuuMt' },
  { date: '22-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/LSkpyBoRkCtK8eBbyvjRJXVH7Q2R5KNb4g7Gy-mDdTVVe6xcUxFW1gMQE1UQ6qM.L8ICW5b0aAEeKN7e' },
  { date: '22-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/aL5s2CczEJpopcFNt35vF9a2-d-0ML-aaPKZY1d6xk3JGXOfMHlLhzEsjxhN1cU.SeQTQwPULuy_aLJv' },
  { date: '23-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Isomerism', url: 'https://api.zoom.us/rec/share/VhwLLAiTEeNURCxBB0J6WSon74vG_nTwaExHsy0fQQkQQqOggX5cr9ngVOOBWakx.0_cyQ5qk7tQDBXm7' },
  { date: '23-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/g4s_iVz68FeC6gLFOrhomoUHR2X5snN_M5iFUtMHYokKD_Pxos4SndNyv-mrmuaA.7rvTvq4buKXDzfbg' },
  { date: '23-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/mqVQIlzP5muJzBJExevHyt3H0KgcqdZlxMTvMJOCTx8kXnoWAj6m-LADIGOiQo07.kdM5SF0oMBShrhqO' },
  { date: '23-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/xPA0-exVmxoOAgXr499rD9AxJ9BYTSf3mnwHcHiqeUYkc2RURP2d5vtvNkxxUEju.0yvvK8Ob3aLo-QjZ' },
  { date: '24-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/YS_8o9mbcxFA8gvd_SsKybJ6YU_1gLgKMQ9T8a4zRiV_oR10yxYjHH07Ac9PXuOp.CziC6uBI20OLACkB' },
  { date: '24-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/327Y190sjCgmEEhMPU9cNzUAy1CmpoArRHAo2qmJMfvuLMP5dGG6CJXkILR99UEP.vdcM1iYAYnhzj7IZ' },
  { date: '24-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/JuMS5RSMBwUkVOKhiP4ZPVZJ7cfp1OrMPEZO9oP_t-TAOzoWlwC-HEpCXJhTOMRt.GQs87BsRG2Mu3e1L' },
  { date: '24-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/r41BjAqbsvgVwOg_2JEJMSL-paF0S4lsNAgbmdbvyeAmYedrTIhwSqSRS-e311Xq._WC51mWXwgywKm9e' },
  { date: '25-01-2024', subject: 'Physics', teacher: 'GARVIT_SHARMA', chapter: 'Doubt Session | Electrostatics', url: 'https://api.zoom.us/rec/share/5bcBtXoA744JHfCdUvZJgpPR6v9JKPvVmPiQ-chG29Y4jq53HpiwOA_JtwytIU7J.GF3LTRx2j-T9nUXY' },
  { date: '25-01-2024', subject: 'Physical Chemistry', teacher: 'SHANTANU_GUPTA', chapter: 'Doubt Session | Chemical Kinetics', url: 'https://api.zoom.us/rec/share/E-ezZjH4W7zXqSNyYBTVQMneAWOJZa5zBRH8ykNKtFkw1YIMC-vplJ9pjDxfV19l.4yH78cMJRS62dQmM' },
  { date: '25-01-2024', subject: 'Botany', teacher: 'AKSHAY_MEHTA', chapter: 'Doubt Session | Molecular Basis Of Inheritance', url: 'https://api.zoom.us/rec/share/I3Xwicvxb1339CWnPJfjO6QkTPr85jblNSg0S3yuPjN1kd5ykuCbQalsZnBmrwu5.1lVbclZ67YBYAfua' },
  { date: '25-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Isomerism', url: 'https://api.zoom.us/rec/share/DhsBABNP5DbL_-uTzejaNDufsEiYwn62KPAGvtL2eZt45EXFpgs_Ux5qzYq8vm1d.sXrOfc6iDxRt4ye4' },
  { date: '25-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/icCmphl43gy6JLGRrqN187S942_oX8JKoFRKOr1QwabCqwIJer5w0T174XOZLhFO.Vk63sX9IVVYODy1L' },
  { date: '25-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/5xUOw2iDqNSS5L-hMEuvaf-xxzJToFKjVEv8EayR9XXX080MVOBQq494tye65-o7.Tl8y2RgUhlnvjhIw' },
  { date: '25-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Health and Disease', url: 'https://api.zoom.us/rec/share/hIRDGGKMdTuWcOpjUTa785GY8qxtPxTLX8IFnCBXuUXE1D_foahPI9u1uAAC2cc-.ZQt9g0EBGDYCunkL' },
  { date: '27-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Isomerism', url: 'https://api.zoom.us/rec/share/4ZgAZcY4cQ7xWlqFsn3i-qnvjjJi0hsyjk3J3yuWfoD-pthNXVo33xIRISKpozVV.7ZV7H3UkBbMfVgjL' },
  { date: '27-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/BMU6_aMF52SrL1KsbaVHfI9KHpaPVn69tVYWFEM64cDVQ7iwMI0JVCeP7YnI8LE5.GzDBqy9lbAmgMj-i' },
  { date: '27-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/BJWJ5bcCxTfrSM4ydGIBlKjkaOFT-q4-MPU6YHdY6HZIbXh2Wmxk4bE3P6HkR03A.irLNyjOl6SOp4qMr' },
  { date: '27-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/jQqZFBbRTMGZMF76Qdd9154i_UR4aXlqOmEpPe9jBc72G9NwbFADFeFkiBRTNM1P.rRxdstYJ1MKzKpKw' },
  { date: '29-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/nZmoDlgAbn1dudHlOw3BopjWv40kpuCHHAHYNjLYw_ZUzVIjdVpsmapN5bq6JVtl.ExeRnrlsq0znh_Fi' },
  { date: '29-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/oESqykOeK0Z90h8Cfkv_krpXddlAXvixUB8VY5C-g7qtUe0pY2p7GIImtekUf0_K.Aevg2CjZkna8fZLX' },
  { date: '29-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Reproduction', url: 'https://api.zoom.us/rec/share/vFIVQluk3vyLIGbc_s7t5UzsRjYZweMfs9zk2qa6LgGRFo-UVapwstm-g_A9QV8n.D6f2oi8ignWiCU_7' },
  { date: '29-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Chemical Kinetics', url: 'https://api.zoom.us/rec/share/aUrm0rHrtmB_IQ023_6TUBlgrgdkr3eQAzgLOyVZb87FwRShN5vWiNFBauerocI.J6GBxOclVKOlLdA2' },
  { date: '30-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Isomerism', url: 'https://api.zoom.us/rec/share/OGYyjgJmXhK1Ba5DMlLV1gp1f9R0uHRqd6hCxxzEJ7-pSZbDcQdrAMNZ_Z0NV2M8.a4wqA_hxZgGdgbyV' },
  { date: '30-01-2024', subject: 'Botany', teacher: 'MAHESH_PATIDAR', chapter: 'Molecular Basis of Inheritance', url: 'https://api.zoom.us/rec/share/S1AOShP4mZshY2UCtEKsWiIZSmh1YJkWLaL5gys7aI47Bo6hjXjimhL2p3d48pe6.ZJLlTmbJXGsV6GQa' },
  { date: '30-01-2024', subject: 'Zoology', teacher: 'ADITYA_GAUTAM', chapter: 'Human Reproduction', url: 'https://api.zoom.us/rec/share/J_1v6Wg6aewG0aQE6mZF3TmI8eO2nVLVBGEEJ4Eyz4ze06B6V9c4MVNqZZfPER2j.RnEKzKpumj5KadlX' },
  { date: '30-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/MqAXguy4bAcLLcyK7CuC2P63sQhNVdYREbnp1KNgv-nEPjQ9FS7GUcoy8ISt31F4.4x0SZ-DSN67cf2GY' },
  { date: '31-01-2024', subject: 'Organic Chemistry', teacher: 'DR_PEEYUSH_PATEL', chapter: 'Isomerism', url: 'https://api.zoom.us/rec/share/dhE8HewLQdQg8LjTCXQi60uXpzjREnRXeTrBXUtcKUWEGh1csxQcCjPf_fGGFfU5.8ez84LRw4ShghgDR' },
  { date: '31-01-2024', subject: 'Physics', teacher: 'SOURABH_MAHESHWARI', chapter: 'Ray Optics', url: 'https://api.zoom.us/rec/share/K2s1GlcYSRH84eQlyeHraZloY3rEreI16X5wUL7owyt3sIcgX2kgzj_6rreNLlCU.OyFWsQ0GKoIDQCGB' },
  { date: '31-01-2024', subject: 'Physics', teacher: 'ABHINAV_CHAUDHARY', chapter: 'Electrostatics', url: 'https://api.zoom.us/rec/share/keETeSLXEjnKHgx4zHPp41Mkocp09Ncd5E7R5RcksYcaNljCetcnnD6DExWNbT5z.po7O8OdhRuH5Raam' },
  { date: '31-01-2024', subject: 'Physical Chemistry', teacher: 'LOKESH_KUMAR', chapter: 'Solution', url: 'https://api.zoom.us/rec/share/ay6ltpi4fwSUHN15_NS1Iy1ljVDyVgBShIp0G15y5ny0sTLIBWV7TahfXIMB9nvG.UWGNc6mC6oXfhzCW' },
  { date: '01-02-2024', subject: 'Physics', teacher: 'SAURABH_CHHAPARWAL', chapter: 'Doubt Session | Ray Optics & Optical Instruments', url: 'https://api.zoom.us/rec/share/gjhuqHeMGlzz6d_LYRFJ-eQ3qg3VpW78gqZ6ZEKeNTaJQtrpkNZ9EYd_OOJJAmAF.-PAqVMOKHnEl-dsS' }
];

const subjects = ['Physics', 'Physical Chemistry', 'Inorganic', 'Organic Chemistry', 'Botany', 'Zoology'];

function App() {
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const filteredLectures = useMemo(() => {
    let filtered = lecturesData;

    if (selectedSubject) {
      filtered = filtered.filter(lecture => lecture.subject === selectedSubject);
    }

    if (searchTerm) {
      filtered = filtered.filter(lecture =>
        lecture.teacher.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lecture.chapter.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lecture.date.includes(searchTerm)
      );
    }

    return filtered;
  }, [selectedSubject, searchTerm]);

  const organizedData = useMemo(() => {
    const organized: { [key: string]: { [key: string]: { [key: string]: Lecture[] } } } = {};

    filteredLectures.forEach(lecture => {
      if (!organized[lecture.subject]) {
        organized[lecture.subject] = {};
      }
      if (!organized[lecture.subject][lecture.teacher]) {
        organized[lecture.subject][lecture.teacher] = {};
      }
      if (!organized[lecture.subject][lecture.teacher][lecture.chapter]) {
        organized[lecture.subject][lecture.teacher][lecture.chapter] = [];
      }
      organized[lecture.subject][lecture.teacher][lecture.chapter].push(lecture);
    });

    // Sort lectures by date
    Object.keys(organized).forEach(subject => {
      Object.keys(organized[subject]).forEach(teacher => {
        Object.keys(organized[subject][teacher]).forEach(chapter => {
          organized[subject][teacher][chapter].sort((a, b) => {
            const dateA = new Date(a.date.split('-').reverse().join('-'));
            const dateB = new Date(b.date.split('-').reverse().join('-'));
            return dateA.getTime() - dateB.getTime();
          });
        });
      });
    });

    return organized;
  }, [filteredLectures]);

  const formatTeacherName = (teacher: string) => {
    return teacher.replace(/_/g, ' ').replace(/^DR /, 'Dr. ');
  };

  const formatDate = (dateStr: string) => {
    const [day, month, year] = dateStr.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  NEET Lectures 2024-25
                </h1>
                <p className="text-sm sm:text-base text-blue-600 font-semibold">MEA, MEPS Batch</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-1">
              <button
                onClick={() => setSelectedSubject('')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedSubject === '' 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                All Subjects
              </button>
              {subjects.map(subject => (
                <button
                  key={subject}
                  onClick={() => setSelectedSubject(subject)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedSubject === subject 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {subject}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-blue-600 hover:bg-blue-50"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden pb-4">
              <div className="flex flex-col space-y-2">
                <button
                  onClick={() => {
                    setSelectedSubject('');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-4 py-3 rounded-lg font-medium text-left transition-all duration-200 ${
                    selectedSubject === '' 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  All Subjects
                </button>
                {subjects.map(subject => (
                  <button
                    key={subject}
                    onClick={() => {
                      setSelectedSubject(subject);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-lg font-medium text-left transition-all duration-200 ${
                      selectedSubject === subject 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    {subject}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Search Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by teacher, chapter, or date..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
          />
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {Object.keys(organizedData).length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="mx-auto w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No lectures found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          Object.entries(organizedData).map(([subject, teachers]) => (
            <div key={subject} className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 border-b-2 border-blue-200 pb-3">
                {subject}
              </h2>
              
              {Object.entries(teachers).map(([teacher, chapters]) => (
                <div key={teacher} className="mb-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <User className="w-6 h-6 text-green-600" />
                    <h3 className="text-xl font-semibold text-gray-700">
                      {formatTeacherName(teacher)}
                    </h3>
                  </div>
                  
                  {Object.entries(chapters).map(([chapter, lectures]) => (
                    <div key={chapter} className="mb-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                      <div className="p-6">
                        <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                          <BookOpen className="w-5 h-5 text-blue-600" />
                          <span>{chapter}</span>
                        </h4>
                        
                        <div className="grid gap-3">
                          {lectures.map((lecture, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:shadow-md transition-all duration-200 group"
                            >
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2 text-sm text-gray-600">
                                  <Calendar className="w-4 h-4" />
                                  <span className="font-medium">{formatDate(lecture.date)}</span>
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-3">
                                <a
                                  href={lecture.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                  <span>Watch</span>
                                </a>
                                <a
                                  href={lecture.url}
                                  download
                                  className="flex items-center space-x-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 text-sm font-medium"
                                >
                                  <Download className="w-4 h-4" />
                                  <span>Download</span>
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))
        )}
      </main>
    </div>
  );
}

export default App;