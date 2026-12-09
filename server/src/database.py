import sqlite3
import uuid
import datetime
import secrets


# ----- OVERALL FILE STRUCTURE -----
# 1. all user related 
# 2. all user verification
# 3. all photo and profilephoto 
# 4. all message related 


USERS_DB = "databases/users.db"
MESSAGES_DB = "databases/messages.db"
GROUPS_DB = "databases/groups.db"

# ---------------------
# ------- USERS -------
# ---------------------
def create_table_users():
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()
    c.execute("""
    CREATE TABLE users (
        id text PRIMARY KEY UNIQUE,
        username text UNIQUE,
        email text UNIQUE,
        password text,
        is_verified integer,
        verification_expires text,
        verification_code text,
        profile_photo_url text,
        created_at text,
        biography text
    )
    """)
    conn.close()


def add_user(user: dict):
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()

    c.execute("""
    INSERT INTO users VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """,(
        user["id"], 
        user["username"],
        user["email"],
        user["password"], 
        user["is_verified"], 
        user["verification_expires"],
        user["verification_code"], 
        user["profile_photo_url"], 
        user["created_at"], 
        user["biography"],)
    )

    conn.commit()

    conn.close()

def get_all_users():
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()
    
    c.execute("SELECT rowid, * FROM users")
    users = c.fetchall()

    conn.close()
    
    return users

def return_user_by_username(username):
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()
    
    c.execute("SELECT * FROM users WHERE username = ?", (username,))
    user = c.fetchone()

    conn.close()

    return user

    
def return_user_by_email(email):
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()
    
    c.execute("SELECT * FROM users WHERE email = ?", (email,))
    user = c.fetchone()


    conn.close()

    return user

def delete_user_by_rowid(rowid):
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()

    c.execute("DELETE FROM users WHERE rowid = ?", (rowid,))
    conn.commit()

    conn.close()

def set_users_password(email, new_hashed_password):
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()

    c.execute("""UPDATE users SET 
    password = ?
    WHERE email = ?""", (new_hashed_password, email,))
    conn.commit()

    conn.close()

def change_username(username, new_username): 
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()

    c.execute("""UPDATE users SET 
    username = ?
    WHERE username = ?""", (new_username, username,))
    conn.commit()

    conn.close()

# ------------------------- 
# ------- BIGRAPGHY -------
# -------------------------

def update_biography(username, bio):
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()

    c.execute("""UPDATE users SET 
    biography = ?
    WHERE username = ?""", (bio, username,))
    conn.commit()

    conn.close()


# ----------------------------
# ------- VERIFICATION -------
# ----------------------------
def verify_user_by_email(email):
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()
    
    c.execute("""UPDATE users
    set is_verified = 1,
    verification_code = NULL,
    verification_expires = NULL
    WHERE email = ?""", (email,))

    conn.commit()

    conn.close()

def set_new_verification_code_for_user(email, code, expires):
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()

    print("im here")

    c.execute("""UPDATE users SET 
    verification_code = ?, verification_expires = ?, is_verified = ? 
    WHERE email = ?""", (code, expires, 0, email,))
    conn.commit()

    conn.close()


# -----------------------------------
# ------- PHOTOS AND PROFILES -------
# -----------------------------------
def update_profile_photo(username, profile_photo_url):
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()

    c.execute("UPDATE users SET profile_photo_url = ? WHERE username = ?", (profile_photo_url, username,))
    conn.commit()

    conn.close()

def get_url_to_users_profile(username: str):
    conn = sqlite3.connect(USERS_DB)
    c = conn.cursor()

    c.execute("SELECT profile_photo_url FROM users WHERE username = ?", (username, ))
    profile_url = c.fetchone()
    conn.commit()

    conn.close()

    return profile_url


if __name__ == "__main__":
    # execute user commands if the script is called directly
    pass

    create_table_users();
    