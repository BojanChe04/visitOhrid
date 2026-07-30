import { Injectable, signal } from '@angular/core';
import { Supabase } from '../supabase/supabase';
import { Session, User } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  session = signal<Session | null>(null);
  user = signal<User | null>(null);
  profile = signal<{ display_name: string; role: string } | null>(null);

  constructor(private supabaseService: Supabase) {
    this.supabaseService.supabase.auth.getSession().then(({ data }) => {
      this.session.set(data.session);
      this.user.set(data.session?.user ?? null);
      if (data.session?.user) this.loadProfile(data.session.user.id);
    });

    this.supabaseService.supabase.auth.onAuthStateChange((_event, session) => {
      this.session.set(session);
      this.user.set(session?.user ?? null);
      if (session?.user) {
        this.loadProfile(session.user.id);
      } else {
        this.profile.set(null);
      }
    });
  }

  private async loadProfile(userId: string) {
    const { data } = await this.supabaseService.supabase
      .from('profiles')
      .select('display_name, role')
      .eq('id', userId)
      .single();

    this.profile.set(data);
  }

  async signUp(email: string, password: string, displayName: string) {
    const { data, error } = await this.supabaseService.supabase.auth.signUp({
      email,
      password
    });

    if (error) throw error;

    if (data.user) {
      const { error: profileError } = await this.supabaseService.supabase
        .from('profiles')
        .insert({ id: data.user.id, display_name: displayName, role: 'user' });

      if (profileError) throw profileError;
    }

    return data;
  }

  async signIn(email: string, password: string) {
    const { data, error } = await this.supabaseService.supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
    return data;
  }

  async signOut() {
    const { error } = await this.supabaseService.supabase.auth.signOut();
    if (error) throw error;
  }

  isLoggedIn(): boolean {
    return this.session() !== null;
  }
}
