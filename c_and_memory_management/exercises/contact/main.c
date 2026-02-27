#include "contact.h"
#include <stdio.h>

// contact can keep upto 200 contacts
contact_t contacts[200];
int last_id = 0;

void new_contact (char* name, char* address, char* email, char* phone) {
    int id = 1;

    for (int i = 0; i < 200; i++) {
        if (contacts[i].name) {
            id++;
        } else {
            break;
        }
    }

    contact_t con = {
        .id = id,
        .name = name,
        .phone = phone,
        .address = address,
        .email = email
    };
    contacts[con.id - 1] = con;
}

void update_contact(int contact_id, contact_t con) {

}

void delete_contact ( int contact_id ) {

}

void search_contact () {

}

void display_contacts () {

}

int main () {
    contact_t user = {
        .name = "Klaus",
        .phone = "0903195403",
        .address = "Los Angelos",
        .email = "klaus@gmail.com"
    };

    new_contact(user.name, user.address, user.email, user.phone);
    new_contact(user.name, user.address, user.email, user.phone);
    new_contact(user.name, user.address, user.email, user.phone);


    for (int i = 0; i < 5; i++) {
        printf("The user %s with the id number of %d \n", contacts[i].name, contacts[i].id);
    }


    return 0;
}
