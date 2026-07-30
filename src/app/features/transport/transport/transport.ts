import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TransportItem {
  name: string;
  phone?: string;
  address?: string;
  website?: string;
  note?: string;
}

@Component({
  selector: 'app-transport',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transport.html',
  styleUrl: './transport.css',
})
export class Transport {
  busImage = '/images/galeb.jpg'; // add an image URL here
  taxiImage = '/images/taxi.jpg'; // add an image URL here
  carRentalImage = '/images/rentailCar.jpg'; // add an image URL here
  transferImage = '/images/car.png'; // add an image URL here

  busIntro = 'Galeb operates local routes around the region and long-distance routes across Macedonia from Ohrid.';
  busLinks = [
    { label: 'Website', url: 'https://galeb.mk/en/' },
    { label: 'Local routes', url: 'https://galeb.mk/en/trips-local' },
    { label: 'Routes across Macedonia', url: 'https://galeb.mk/en/trips' },
  ];

  taxis: TransportItem[] = [
    { name: 'Aktuel', phone: '13-222', address: 'Shar Planina 11, Ohrid' },
    { name: 'Bel Mercedes', phone: '13-800', address: 'Pariska Komuna 15, Ohrid' },
    { name: 'Dalchev Val Company',phone: '+389 76 899967', address: 'Dejan Vojvoda 18, Ohrid' },
    { name: 'Delux', phone: '13-088', address: 'Klaudija Vtora bb, Ohrid' },
    { name: 'Favorit',phone:'070 775-951', address: 'Ilindenska, s. Velgoshti 68, Ohrid' },
    { name: 'Gringosi',phone:'+389 75 468 770', address: 'nas. Racha, Ohrid' },
    { name: 'Katkic Company',phone:'+389 75 815959', address: 'Rashanec 23-a, Ohrid' },
    { name: 'Mercedes', phone: '13-666', address: 'Gjorche Petrov 6, Ohrid' },
    { name: 'Suzuki', phone: '13-999 / 13-111 / 13-444 / 13-000', address: 'bul. Turistichka 36, Ohrid' },
    { name: 'Taxi Mobi Dik', phone: '13-006', address: 'bul. Turistichka 75, Ohrid' },
  ];

  carRentals: TransportItem[] = [
    { name: 'GoGo Rent a Car Ohrid', phone: '072 609 019', address: 'Dejan Vojvoda br.45 Lokal 6', website: 'https://gogo.mk/' },
    { name: 'Rent a Car Kiko Ohrid', phone: '078 384 988', address: 'Sv. Naum bb', website: 'https://www.kikorentacar.com/' },
    { name: 'Lara Rent', phone: '070 817 236', address: 'Goce Delchev 287' },
    { name: 'Ohrid Rent A Car, Scooters & Motorcycles – Escape', phone: '070 232 915', address: 'Kuzman Josifovski 1', website: 'http://ohridrentacar.com/' },
    { name: 'Pegasus Rent A Car Ohrid', phone: '078 252 651', address: 'Partizanska 1', website: 'http://www.rentacarohrid.mk/' },
    { name: 'GoGo Rent A Car Airport Ohrid', phone: '072 633 451', address: 'Aerodrom Sv. Apostol Pavle', website: 'https://gogo.mk/' },
    { name: 'TUD Rent A Car Ohrid', phone: '075 630 432', address: 'Dimitar Vlahov 13', website: 'https://tudrent.com/' },
    { name: 'B&B Rent a Car Ohrid', phone: '076 338 700', address: 'Dimitar Vlahov 64', website: 'https://rentohrid.com/' },
    { name: 'Alfa Rent a Car', phone: '070 414 644', address: 'Ohrid St. Paul the Apostle Airport', website: 'http://www.alfarentacar.mk/' },
    { name: 'Rent a Car (Nova Riviera)', phone: '046 209 900', address: 'Promenade Macedonia 4', website: 'https://ohridrental.com/' },
    { name: 'Rent a Car Life Cars', phone: '071 718 000', address: 'Partizanska 8', website: 'https://lifecars.mk/' },
    { name: 'Car Rental Ohrid', phone: '078 888 618', address: 'Sirma Vojvoda 19a' },
    { name: 'Sixt Rent a Car Ohrid / Hotel Inex Olgica', phone: '075 448 513', address: 'Shën Naumi i Ohrit 5-7', website: 'https://www.sixt.com/' },
    { name: 'Rent a Car Ohrid', phone: '070 232 915', address: 'Boulevard Turistichka', website: 'http://www.rentacarohrid.com/' },
    { name: 'Traveo – Car Rental Ohrid', phone: '078 453 969', address: 'Dimitar Vlahov 18/4' },
    { name: 'Alamo Rent A Car', phone: '078 504 500', address: 'Ohrid St Paul The Apostle Airport', website: 'https://www.alamo.com/' },
    { name: 'Ohrid Car Rental – InterWays', phone: '075 404 031', address: 'Ohrid St. Paul The Apostle Airport', website: 'https://macedoniarentacar.com.mk/' },
    { name: 'Enterprise Rent-A-Car', phone: '078 504 500', address: 'Ohrid St Paul The Apostle Airport', website: 'https://www.enterprise.com/' },
    { name: 'InsideAuto', phone: '070 377 078', address: 'Bulevar Makedonski Prosvetiteli', website: 'https://insideauto.mk/' },
    { name: 'Rent a Car Ohrid – iGo Transport and Rental Agency', phone: '078 453 969', address: 'St Clement of Ohrid' },
  ];

  transferIntro = 'Book a private airport transfer or guided tour to and from Ohrid.';
  transferLinks = [
    { label: 'Ohrid Transfer Tours', url: 'https://ohridtransfertours.com/' },
  ];
}
