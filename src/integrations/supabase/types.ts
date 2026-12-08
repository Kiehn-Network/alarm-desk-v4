export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      app_modules: {
        Row: {
          beschreibung: string | null
          created_at: string
          enabled: boolean
          id: string
          is_global: boolean
          key: string
          name: string
          parent_key: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          beschreibung?: string | null
          created_at?: string
          enabled?: boolean
          id?: string
          is_global?: boolean
          key: string
          name: string
          parent_key?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          beschreibung?: string | null
          created_at?: string
          enabled?: boolean
          id?: string
          is_global?: boolean
          key?: string
          name?: string
          parent_key?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "app_modules_parent_key_fkey"
            columns: ["parent_key"]
            isOneToOne: false
            referencedRelation: "app_modules"
            referencedColumns: ["key"]
          },
        ]
      }
      app_settings: {
        Row: {
          bericht_versand_mode: string
          budeko_bericht_email: string | null
          budeko_notiz: string | null
          dashboard_hinweis: string | null
          domain_id: string
          fahrer_zeiten_config: NonNullable<Json>
          firmenname: string
          logo_url: string | null
          pdf_zeiten_config: NonNullable<Json>
          rohrservice_bericht_email: string | null
          rohrservice_notiz: string | null
          rohrservice_variante: string
          theme: string
          updated_at: string
          updated_by: string | null
          wartung_aktiv: boolean
          wartung_farbe: string
          wartung_nachricht: string | null
          zentrale_adresse: string | null
        }
        ComputedFields: never
        Insert: {
          bericht_versand_mode?: string
          budeko_bericht_email?: string | null
          budeko_notiz?: string | null
          dashboard_hinweis?: string | null
          domain_id: string
          fahrer_zeiten_config?: NonNullable<Json>
          firmenname?: string
          logo_url?: string | null
          pdf_zeiten_config?: NonNullable<Json>
          rohrservice_bericht_email?: string | null
          rohrservice_notiz?: string | null
          rohrservice_variante?: string
          theme?: string
          updated_at?: string
          updated_by?: string | null
          wartung_aktiv?: boolean
          wartung_farbe?: string
          wartung_nachricht?: string | null
          zentrale_adresse?: string | null
        }
        Update: {
          bericht_versand_mode?: string
          budeko_bericht_email?: string | null
          budeko_notiz?: string | null
          dashboard_hinweis?: string | null
          domain_id?: string
          fahrer_zeiten_config?: NonNullable<Json>
          firmenname?: string
          logo_url?: string | null
          pdf_zeiten_config?: NonNullable<Json>
          rohrservice_bericht_email?: string | null
          rohrservice_notiz?: string | null
          rohrservice_variante?: string
          theme?: string
          updated_at?: string
          updated_by?: string | null
          wartung_aktiv?: boolean
          wartung_farbe?: string
          wartung_nachricht?: string | null
          zentrale_adresse?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "app_settings_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: true
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      app_versions: {
        Row: {
          changelog: string | null
          created_at: string
          created_by: string | null
          id: string
          released_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          changelog?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          released_at?: string
          version: string
        }
        Update: {
          changelog?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          released_at?: string
          version?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          changes: NonNullable<Json>
          created_at: string
          domain_id: string | null
          id: number
          record_id: string | null
          table_name: string
          user_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          changes?: NonNullable<Json>
          created_at?: string
          domain_id?: string | null
          id?: never
          record_id?: string | null
          table_name: string
          user_id?: string | null
          user_name?: string | null
        }
        Update: {
          action?: string
          changes?: NonNullable<Json>
          created_at?: string
          domain_id?: string | null
          id?: never
          record_id?: string | null
          table_name?: string
          user_id?: string | null
          user_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_log_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      auswertung_pins: {
        Row: {
          adresse: string | null
          created_at: string
          created_by: string
          domain_id: string
          ereignis_am: string
          id: string
          kategorie: string
          lat: number
          lng: number
          notiz: string | null
          titel: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          created_at?: string
          created_by: string
          domain_id: string
          ereignis_am?: string
          id?: string
          kategorie?: string
          lat: number
          lng: number
          notiz?: string | null
          titel: string
          updated_at?: string
        }
        Update: {
          adresse?: string | null
          created_at?: string
          created_by?: string
          domain_id?: string
          ereignis_am?: string
          id?: string
          kategorie?: string
          lat?: number
          lng?: number
          notiz?: string | null
          titel?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auswertung_pins_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      budeko_berichte: {
        Row: {
          anrufer_adresse: string | null
          anrufer_firma: string | null
          anrufer_name: string | null
          anrufer_telefon: string | null
          bericht_nr: number
          created_at: string
          created_by: string | null
          diensthabender_alarmzentrale: string | null
          domain_id: string
          id: string
          is_demo: boolean
          mieter_name: string | null
          mieter_ort: string | null
          mieter_strasse: string | null
          mieter_telefon: string | null
          monteur_weitergabe: string | null
          stoerungsart: string | null
          updated_at: string
          versendet: boolean
          versendet_am: string | null
          versendet_an: string | null
          weiterleitung: string | null
          zeit_kundenanruf: string | null
          zeit_weitergabe: string | null
        }
        ComputedFields: never
        Insert: {
          anrufer_adresse?: string | null
          anrufer_firma?: string | null
          anrufer_name?: string | null
          anrufer_telefon?: string | null
          bericht_nr?: number
          created_at?: string
          created_by?: string | null
          diensthabender_alarmzentrale?: string | null
          domain_id: string
          id?: string
          is_demo?: boolean
          mieter_name?: string | null
          mieter_ort?: string | null
          mieter_strasse?: string | null
          mieter_telefon?: string | null
          monteur_weitergabe?: string | null
          stoerungsart?: string | null
          updated_at?: string
          versendet?: boolean
          versendet_am?: string | null
          versendet_an?: string | null
          weiterleitung?: string | null
          zeit_kundenanruf?: string | null
          zeit_weitergabe?: string | null
        }
        Update: {
          anrufer_adresse?: string | null
          anrufer_firma?: string | null
          anrufer_name?: string | null
          anrufer_telefon?: string | null
          bericht_nr?: number
          created_at?: string
          created_by?: string | null
          diensthabender_alarmzentrale?: string | null
          domain_id?: string
          id?: string
          is_demo?: boolean
          mieter_name?: string | null
          mieter_ort?: string | null
          mieter_strasse?: string | null
          mieter_telefon?: string | null
          monteur_weitergabe?: string | null
          stoerungsart?: string | null
          updated_at?: string
          versendet?: boolean
          versendet_am?: string | null
          versendet_an?: string | null
          weiterleitung?: string | null
          zeit_kundenanruf?: string | null
          zeit_weitergabe?: string | null
        }
        Relationships: []
      }
      budeko_mitarbeiter: {
        Row: {
          aktiv: boolean
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          name: string
          telefon_1: string | null
          telefon_2: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          name: string
          telefon_1?: string | null
          telefon_2?: string | null
          updated_at?: string
        }
        Update: {
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          name?: string
          telefon_1?: string | null
          telefon_2?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      budeko_notdienst: {
        Row: {
          bis: string
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          mitarbeiter_id: string
          updated_at: string
          von: string
        }
        ComputedFields: never
        Insert: {
          bis: string
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          mitarbeiter_id: string
          updated_at?: string
          von: string
        }
        Update: {
          bis?: string
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          mitarbeiter_id?: string
          updated_at?: string
          von?: string
        }
        Relationships: [
          {
            foreignKeyName: "budeko_notdienst_mitarbeiter_id_fkey"
            columns: ["mitarbeiter_id"]
            isOneToOne: false
            referencedRelation: "budeko_mitarbeiter"
            referencedColumns: ["id"]
          },
        ]
      }
      budeko_notiz_dateien: {
        Row: {
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          label: string
          mime_type: string | null
          size_bytes: number | null
          sort_order: number
          storage_path: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          label: string
          mime_type?: string | null
          size_bytes?: number | null
          sort_order?: number
          storage_path: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          label?: string
          mime_type?: string | null
          size_bytes?: number | null
          sort_order?: number
          storage_path?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          is_demo: boolean
          kind: string
          restricted_roles: Database["public"]["Enums"]["app_role"][] | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          is_demo?: boolean
          kind: string
          restricted_roles?: Database["public"]["Enums"]["app_role"][] | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          is_demo?: boolean
          kind?: string
          restricted_roles?: Database["public"]["Enums"]["app_role"][] | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          attachment_mime: string | null
          attachment_name: string | null
          attachment_path: string | null
          attachment_size: number | null
          body: string | null
          conversation_id: string
          created_at: string
          deleted_at: string | null
          domain_id: string
          edited_at: string | null
          id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_mime?: string | null
          attachment_name?: string | null
          attachment_path?: string | null
          attachment_size?: number | null
          body?: string | null
          conversation_id: string
          created_at?: string
          deleted_at?: string | null
          domain_id: string
          edited_at?: string | null
          id?: string
          sender_id: string
        }
        Update: {
          attachment_mime?: string | null
          attachment_name?: string | null
          attachment_path?: string | null
          attachment_size?: number | null
          body?: string | null
          conversation_id?: string
          created_at?: string
          deleted_at?: string | null
          domain_id?: string
          edited_at?: string | null
          id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_participants: {
        Row: {
          conversation_id: string
          domain_id: string
          joined_at: string
          last_read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          domain_id: string
          joined_at?: string
          last_read_at?: string
          user_id: string
        }
        Update: {
          conversation_id?: string
          domain_id?: string
          joined_at?: string
          last_read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      checklisten_vorlagen: {
        Row: {
          aktiv: boolean
          created_at: string
          created_by: string | null
          domain_id: string
          einsatz_typ: string
          id: string
          name: string
          punkte: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id: string
          einsatz_typ?: string
          id?: string
          name: string
          punkte?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id?: string
          einsatz_typ?: string
          id?: string
          name?: string
          punkte?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      data_purge_requests: {
        Row: {
          affected_count: number | null
          created_at: string
          decided_at: string | null
          decided_by: string | null
          domain_id: string
          executed_at: string | null
          id: string
          initiator: string
          note: string | null
          requested_at: string
          requested_by: string
          scope: string
          status: string
          target_table: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          affected_count?: number | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          domain_id: string
          executed_at?: string | null
          id?: string
          initiator?: string
          note?: string | null
          requested_at?: string
          requested_by: string
          scope?: string
          status?: string
          target_table?: string | null
          updated_at?: string
        }
        Update: {
          affected_count?: number | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          domain_id?: string
          executed_at?: string | null
          id?: string
          initiator?: string
          note?: string | null
          requested_at?: string
          requested_by?: string
          scope?: string
          status?: string
          target_table?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "data_purge_requests_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      datei_historie: {
        Row: {
          changed_at: string
          changed_by: string | null
          datei_id: string
          domain_id: string
          field_name: string
          id: string
          new_value: string | null
          old_value: string | null
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          datei_id: string
          domain_id: string
          field_name: string
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          datei_id?: string
          domain_id?: string
          field_name?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "datei_historie_datei_id_fkey"
            columns: ["datei_id"]
            isOneToOne: false
            referencedRelation: "dateien"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "datei_historie_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      datei_verknuepfungen: {
        Row: {
          created_at: string
          created_by: string | null
          datei_a_id: string
          datei_b_id: string
          domain_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          datei_a_id: string
          datei_b_id: string
          domain_id: string
          id?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          datei_a_id?: string
          datei_b_id?: string
          domain_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "datei_verknuepfungen_datei_a_id_fkey"
            columns: ["datei_a_id"]
            isOneToOne: false
            referencedRelation: "dateien"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "datei_verknuepfungen_datei_b_id_fkey"
            columns: ["datei_b_id"]
            isOneToOne: false
            referencedRelation: "dateien"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "datei_verknuepfungen_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      dateien: {
        Row: {
          address: string | null
          anlagen_nr: string | null
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          deleted_reason: string | null
          domain_id: string
          filename: string
          folder: string | null
          id: string
          is_demo: boolean
          key_number: string | null
          kunden_name: string | null
          legacy_id: string | null
          mime_type: string | null
          notiz: string | null
          size_bytes: number | null
          storage_path: string | null
          teilnehmer_id: string | null
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          anlagen_nr?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          deleted_reason?: string | null
          domain_id: string
          filename: string
          folder?: string | null
          id?: string
          is_demo?: boolean
          key_number?: string | null
          kunden_name?: string | null
          legacy_id?: string | null
          mime_type?: string | null
          notiz?: string | null
          size_bytes?: number | null
          storage_path?: string | null
          teilnehmer_id?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          address?: string | null
          anlagen_nr?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          deleted_reason?: string | null
          domain_id?: string
          filename?: string
          folder?: string | null
          id?: string
          is_demo?: boolean
          key_number?: string | null
          kunden_name?: string | null
          legacy_id?: string | null
          mime_type?: string | null
          notiz?: string | null
          size_bytes?: number | null
          storage_path?: string | null
          teilnehmer_id?: string | null
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dateien_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      dienst_telefone: {
        Row: {
          aktiv: boolean
          created_at: string
          domain_id: string
          id: string
          name: string
          nummer: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          created_at?: string
          domain_id: string
          id?: string
          name: string
          nummer: string
        }
        Update: {
          aktiv?: boolean
          created_at?: string
          domain_id?: string
          id?: string
          name?: string
          nummer?: string
        }
        Relationships: [
          {
            foreignKeyName: "dienst_telefone_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      dienstausweis_daten: {
        Row: {
          ausweis_nr: string | null
          created_at: string
          domain_id: string
          foto: string | null
          funktion: string | null
          gueltig_bis: string | null
          id: string
          pruef_token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ausweis_nr?: string | null
          created_at?: string
          domain_id: string
          foto?: string | null
          funktion?: string | null
          gueltig_bis?: string | null
          id?: string
          pruef_token?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ausweis_nr?: string | null
          created_at?: string
          domain_id?: string
          foto?: string | null
          funktion?: string | null
          gueltig_bis?: string | null
          id?: string
          pruef_token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      dienstausweis_designs: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      dienstplaene: {
        Row: {
          created_at: string
          domain_id: string
          file_path: string
          file_size: number | null
          id: string
          is_demo: boolean
          title: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain_id: string
          file_path: string
          file_size?: number | null
          id?: string
          is_demo?: boolean
          title: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          domain_id?: string
          file_path?: string
          file_size?: number | null
          id?: string
          is_demo?: boolean
          title?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dienstplaene_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      domain_email_settings: {
        Row: {
          api_key: string | null
          bcc_email: string | null
          brand_footer_html: string | null
          brand_greeting: string | null
          brand_header_label: string | null
          brand_layout: string
          brand_logo_url: string | null
          brand_primary_color: string | null
          brand_signature: string | null
          domain_id: string
          from_email: string | null
          from_name: string | null
          mailgun_domain: string | null
          mailgun_region: string | null
          mode: string
          provider: string | null
          smtp_host: string | null
          smtp_password: string | null
          smtp_port: number | null
          smtp_secure: string | null
          smtp_username: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          bcc_email?: string | null
          brand_footer_html?: string | null
          brand_greeting?: string | null
          brand_header_label?: string | null
          brand_layout?: string
          brand_logo_url?: string | null
          brand_primary_color?: string | null
          brand_signature?: string | null
          domain_id: string
          from_email?: string | null
          from_name?: string | null
          mailgun_domain?: string | null
          mailgun_region?: string | null
          mode?: string
          provider?: string | null
          smtp_host?: string | null
          smtp_password?: string | null
          smtp_port?: number | null
          smtp_secure?: string | null
          smtp_username?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          api_key?: string | null
          bcc_email?: string | null
          brand_footer_html?: string | null
          brand_greeting?: string | null
          brand_header_label?: string | null
          brand_layout?: string
          brand_logo_url?: string | null
          brand_primary_color?: string | null
          brand_signature?: string | null
          domain_id?: string
          from_email?: string | null
          from_name?: string | null
          mailgun_domain?: string | null
          mailgun_region?: string | null
          mode?: string
          provider?: string | null
          smtp_host?: string | null
          smtp_password?: string | null
          smtp_port?: number | null
          smtp_secure?: string | null
          smtp_username?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "domain_email_settings_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: true
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      domain_modules: {
        Row: {
          created_at: string
          domain_id: string
          enabled: boolean
          module_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain_id: string
          enabled?: boolean
          module_key: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          domain_id?: string
          enabled?: boolean
          module_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "domain_modules_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      domains: {
        Row: {
          created_at: string
          id: string
          name: string
          slug: string
          status: string
          support_pin: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          slug: string
          status?: string
          support_pin: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          slug?: string
          status?: string
          support_pin?: string
          updated_at?: string
        }
        Relationships: []
      }
      driver_locations: {
        Row: {
          accuracy: number | null
          domain_id: string
          heading: number | null
          lat: number
          lng: number
          speed: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accuracy?: number | null
          domain_id: string
          heading?: number | null
          lat: number
          lng: number
          speed?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          accuracy?: number | null
          domain_id?: string
          heading?: number | null
          lat?: number
          lng?: number
          speed?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      einsaetze: {
        Row: {
          abfahrt_am: string | null
          abfahrt_zentrale_am: string | null
          abgeschlossen_am: string | null
          ablehnung_grund: string | null
          address: string | null
          alarm_am: string | null
          anlagen_nr: string | null
          approved_at: string | null
          approved_by: string | null
          assigned_at: string | null
          assigned_to: string | null
          bericht_data: Json | null
          bericht_typ: string | null
          beschreibung: string | null
          created_at: string
          created_by: string
          domain_id: string
          einsatz_ende_am: string | null
          einsatz_typ: string
          einsatzgrund: string
          einsatzgrund_id: string | null
          geplant_am: string | null
          hausnotruf_loesung: string | null
          hausnotruf_problem: string | null
          hausnotruf_provider: string | null
          id: string
          is_demo: boolean
          key_number: string | null
          kunden_email: string | null
          kunden_name: string | null
          legacy_data: Json | null
          prioritaet: Database["public"]["Enums"]["einsatz_prioritaet"]
          status: Database["public"]["Enums"]["einsatz_status"]
          storniert_at: string | null
          storniert_by: string | null
          storniert_grund: string | null
          sub_unternehmen: string | null
          teilnehmer_id: string | null
          updated_at: string
          vor_ort_am: string | null
          ziel_lat: number | null
          ziel_lng: number | null
        }
        ComputedFields: never
        Insert: {
          abfahrt_am?: string | null
          abfahrt_zentrale_am?: string | null
          abgeschlossen_am?: string | null
          ablehnung_grund?: string | null
          address?: string | null
          alarm_am?: string | null
          anlagen_nr?: string | null
          approved_at?: string | null
          approved_by?: string | null
          assigned_at?: string | null
          assigned_to?: string | null
          bericht_data?: Json | null
          bericht_typ?: string | null
          beschreibung?: string | null
          created_at?: string
          created_by: string
          domain_id: string
          einsatz_ende_am?: string | null
          einsatz_typ?: string
          einsatzgrund: string
          einsatzgrund_id?: string | null
          geplant_am?: string | null
          hausnotruf_loesung?: string | null
          hausnotruf_problem?: string | null
          hausnotruf_provider?: string | null
          id?: string
          is_demo?: boolean
          key_number?: string | null
          kunden_email?: string | null
          kunden_name?: string | null
          legacy_data?: Json | null
          prioritaet?: Database["public"]["Enums"]["einsatz_prioritaet"]
          status?: Database["public"]["Enums"]["einsatz_status"]
          storniert_at?: string | null
          storniert_by?: string | null
          storniert_grund?: string | null
          sub_unternehmen?: string | null
          teilnehmer_id?: string | null
          updated_at?: string
          vor_ort_am?: string | null
          ziel_lat?: number | null
          ziel_lng?: number | null
        }
        Update: {
          abfahrt_am?: string | null
          abfahrt_zentrale_am?: string | null
          abgeschlossen_am?: string | null
          ablehnung_grund?: string | null
          address?: string | null
          alarm_am?: string | null
          anlagen_nr?: string | null
          approved_at?: string | null
          approved_by?: string | null
          assigned_at?: string | null
          assigned_to?: string | null
          bericht_data?: Json | null
          bericht_typ?: string | null
          beschreibung?: string | null
          created_at?: string
          created_by?: string
          domain_id?: string
          einsatz_ende_am?: string | null
          einsatz_typ?: string
          einsatzgrund?: string
          einsatzgrund_id?: string | null
          geplant_am?: string | null
          hausnotruf_loesung?: string | null
          hausnotruf_problem?: string | null
          hausnotruf_provider?: string | null
          id?: string
          is_demo?: boolean
          key_number?: string | null
          kunden_email?: string | null
          kunden_name?: string | null
          legacy_data?: Json | null
          prioritaet?: Database["public"]["Enums"]["einsatz_prioritaet"]
          status?: Database["public"]["Enums"]["einsatz_status"]
          storniert_at?: string | null
          storniert_by?: string | null
          storniert_grund?: string | null
          sub_unternehmen?: string | null
          teilnehmer_id?: string | null
          updated_at?: string
          vor_ort_am?: string | null
          ziel_lat?: number | null
          ziel_lng?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "einsaetze_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "einsaetze_einsatzgrund_id_fkey"
            columns: ["einsatzgrund_id"]
            isOneToOne: false
            referencedRelation: "einsatz_gruende"
            referencedColumns: ["id"]
          },
        ]
      }
      einsatz_checklisten: {
        Row: {
          abgeschlossen: boolean
          abgeschlossen_am: string | null
          abgeschlossen_by: string | null
          created_at: string
          created_by: string | null
          domain_id: string
          einsatz_id: string
          id: string
          punkte: NonNullable<Json>
          updated_at: string
          vorlage_id: string | null
          vorlage_name: string
        }
        ComputedFields: never
        Insert: {
          abgeschlossen?: boolean
          abgeschlossen_am?: string | null
          abgeschlossen_by?: string | null
          created_at?: string
          created_by?: string | null
          domain_id: string
          einsatz_id: string
          id?: string
          punkte?: NonNullable<Json>
          updated_at?: string
          vorlage_id?: string | null
          vorlage_name: string
        }
        Update: {
          abgeschlossen?: boolean
          abgeschlossen_am?: string | null
          abgeschlossen_by?: string | null
          created_at?: string
          created_by?: string | null
          domain_id?: string
          einsatz_id?: string
          id?: string
          punkte?: NonNullable<Json>
          updated_at?: string
          vorlage_id?: string | null
          vorlage_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "einsatz_checklisten_einsatz_id_fkey"
            columns: ["einsatz_id"]
            isOneToOne: false
            referencedRelation: "einsaetze"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "einsatz_checklisten_vorlage_id_fkey"
            columns: ["vorlage_id"]
            isOneToOne: false
            referencedRelation: "checklisten_vorlagen"
            referencedColumns: ["id"]
          },
        ]
      }
      einsatz_email_log: {
        Row: {
          domain_id: string
          einsatz_id: string
          error_message: string | null
          id: string
          recipient_email: string
          sent_at: string
          sent_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          domain_id: string
          einsatz_id: string
          error_message?: string | null
          id?: string
          recipient_email: string
          sent_at?: string
          sent_by?: string | null
          status?: string
        }
        Update: {
          domain_id?: string
          einsatz_id?: string
          error_message?: string | null
          id?: string
          recipient_email?: string
          sent_at?: string
          sent_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "einsatz_email_log_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      einsatz_gruende: {
        Row: {
          aktiv: boolean
          created_at: string
          created_by: string | null
          domain_id: string
          einsatz_typ: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id: string
          einsatz_typ?: string | null
          id?: string
          name: string
        }
        Update: {
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id?: string
          einsatz_typ?: string | null
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "einsatz_gruende_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      einsatz_historie: {
        Row: {
          changed_at: string
          changed_by: string | null
          domain_id: string
          einsatz_id: string
          field_name: string
          id: string
          new_value: string | null
          old_value: string | null
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          domain_id: string
          einsatz_id: string
          field_name: string
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          domain_id?: string
          einsatz_id?: string
          field_name?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "einsatz_historie_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "einsatz_historie_einsatz_id_fkey"
            columns: ["einsatz_id"]
            isOneToOne: false
            referencedRelation: "einsaetze"
            referencedColumns: ["id"]
          },
        ]
      }
      einsatz_partner_shares: {
        Row: {
          ablehnung_grund: string | null
          created_at: string
          created_by: string | null
          einsatz_id: string
          id: string
          owner_domain_id: string
          partner_assigned_to: string | null
          partner_domain_id: string
          partner_notiz: string | null
          status: Database["public"]["Enums"]["intervention_share_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ablehnung_grund?: string | null
          created_at?: string
          created_by?: string | null
          einsatz_id: string
          id?: string
          owner_domain_id: string
          partner_assigned_to?: string | null
          partner_domain_id: string
          partner_notiz?: string | null
          status?: Database["public"]["Enums"]["intervention_share_status"]
          updated_at?: string
        }
        Update: {
          ablehnung_grund?: string | null
          created_at?: string
          created_by?: string | null
          einsatz_id?: string
          id?: string
          owner_domain_id?: string
          partner_assigned_to?: string | null
          partner_domain_id?: string
          partner_notiz?: string | null
          status?: Database["public"]["Enums"]["intervention_share_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "einsatz_partner_shares_einsatz_id_fkey"
            columns: ["einsatz_id"]
            isOneToOne: false
            referencedRelation: "einsaetze"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "einsatz_partner_shares_owner_domain_id_fkey"
            columns: ["owner_domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "einsatz_partner_shares_partner_domain_id_fkey"
            columns: ["partner_domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      erp_outbox: {
        Row: {
          created_at: string
          created_by: string | null
          domain_id: string
          einsatz_id: string
          external_id: string
          id: string
          last_error: string | null
          next_retry_at: string | null
          payload: NonNullable<Json>
          sent_at: string | null
          status: Database["public"]["Enums"]["erp_outbox_status"]
          tries: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          domain_id: string
          einsatz_id: string
          external_id: string
          id?: string
          last_error?: string | null
          next_retry_at?: string | null
          payload: NonNullable<Json>
          sent_at?: string | null
          status?: Database["public"]["Enums"]["erp_outbox_status"]
          tries?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          domain_id?: string
          einsatz_id?: string
          external_id?: string
          id?: string
          last_error?: string | null
          next_retry_at?: string | null
          payload?: NonNullable<Json>
          sent_at?: string | null
          status?: Database["public"]["Enums"]["erp_outbox_status"]
          tries?: number
          updated_at?: string
        }
        Relationships: []
      }
      erp_settings: {
        Row: {
          aender_personal_nr: number | null
          aktiv: boolean
          api_base: string
          api_token: string
          api_user: string
          auto_on_abschluss: boolean
          domain_id: string
          endpoint_path: string
          updated_at: string
          updated_by: string | null
          use_api_prefix: boolean
        }
        ComputedFields: never
        Insert: {
          aender_personal_nr?: number | null
          aktiv?: boolean
          api_base?: string
          api_token?: string
          api_user?: string
          auto_on_abschluss?: boolean
          domain_id: string
          endpoint_path?: string
          updated_at?: string
          updated_by?: string | null
          use_api_prefix?: boolean
        }
        Update: {
          aender_personal_nr?: number | null
          aktiv?: boolean
          api_base?: string
          api_token?: string
          api_user?: string
          auto_on_abschluss?: boolean
          domain_id?: string
          endpoint_path?: string
          updated_at?: string
          updated_by?: string | null
          use_api_prefix?: boolean
        }
        Relationships: []
      }
      findo_anhaenger: {
        Row: {
          besitzer_adresse: string | null
          besitzer_email: string | null
          besitzer_name: string
          besitzer_telefon: string | null
          created_at: string
          domain_id: string
          ersatz_lagerort: string | null
          fid: string
          id: string
          notizen: string | null
          paket: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          besitzer_adresse?: string | null
          besitzer_email?: string | null
          besitzer_name: string
          besitzer_telefon?: string | null
          created_at?: string
          domain_id: string
          ersatz_lagerort?: string | null
          fid: string
          id?: string
          notizen?: string | null
          paket?: string
          status?: string
          updated_at?: string
        }
        Update: {
          besitzer_adresse?: string | null
          besitzer_email?: string | null
          besitzer_name?: string
          besitzer_telefon?: string | null
          created_at?: string
          domain_id?: string
          ersatz_lagerort?: string | null
          fid?: string
          id?: string
          notizen?: string | null
          paket?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "findo_anhaenger_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      findo_fundmeldungen: {
        Row: {
          anhaenger_id: string
          bearbeitet_von_name: string | null
          created_at: string
          domain_id: string
          finder_kontakt: string | null
          finder_name: string | null
          fundort: string | null
          id: string
          nachricht: string | null
          notizen: string | null
          status: string
          updated_at: string
          weg: string
        }
        ComputedFields: never
        Insert: {
          anhaenger_id: string
          bearbeitet_von_name?: string | null
          created_at?: string
          domain_id: string
          finder_kontakt?: string | null
          finder_name?: string | null
          fundort?: string | null
          id?: string
          nachricht?: string | null
          notizen?: string | null
          status?: string
          updated_at?: string
          weg?: string
        }
        Update: {
          anhaenger_id?: string
          bearbeitet_von_name?: string | null
          created_at?: string
          domain_id?: string
          finder_kontakt?: string | null
          finder_name?: string | null
          fundort?: string | null
          id?: string
          nachricht?: string | null
          notizen?: string | null
          status?: string
          updated_at?: string
          weg?: string
        }
        Relationships: [
          {
            foreignKeyName: "findo_fundmeldungen_anhaenger_id_fkey"
            columns: ["anhaenger_id"]
            isOneToOne: false
            referencedRelation: "findo_anhaenger"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "findo_fundmeldungen_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      fuhrpark_fahrzeuge: {
        Row: {
          art: string
          baujahr: number | null
          bezeichnung: string | null
          created_at: string
          domain_id: string
          erstellt_von: string | null
          erstellt_von_name: string | null
          fahrer_auswahl: boolean
          hauptfahrer: string | null
          id: string
          kennzeichen: string
          km_stand: number | null
          marke: string | null
          modell: string | null
          notizen: string | null
          status: string
          tankart: string
          updated_at: string
          vin: string | null
        }
        ComputedFields: never
        Insert: {
          art?: string
          baujahr?: number | null
          bezeichnung?: string | null
          created_at?: string
          domain_id: string
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          fahrer_auswahl?: boolean
          hauptfahrer?: string | null
          id?: string
          kennzeichen: string
          km_stand?: number | null
          marke?: string | null
          modell?: string | null
          notizen?: string | null
          status?: string
          tankart?: string
          updated_at?: string
          vin?: string | null
        }
        Update: {
          art?: string
          baujahr?: number | null
          bezeichnung?: string | null
          created_at?: string
          domain_id?: string
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          fahrer_auswahl?: boolean
          hauptfahrer?: string | null
          id?: string
          kennzeichen?: string
          km_stand?: number | null
          marke?: string | null
          modell?: string | null
          notizen?: string | null
          status?: string
          tankart?: string
          updated_at?: string
          vin?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fuhrpark_fahrzeuge_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuhrpark_fahrzeuge_erstellt_von_fkey"
            columns: ["erstellt_von"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      fuhrpark_km_log: {
        Row: {
          created_at: string
          domain_id: string
          fahrzeug_id: string
          id: string
          km_stand: number
          notiert_am: string
          notiert_von: string | null
          notiert_von_name: string | null
          notizen: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain_id: string
          fahrzeug_id: string
          id?: string
          km_stand: number
          notiert_am?: string
          notiert_von?: string | null
          notiert_von_name?: string | null
          notizen?: string | null
        }
        Update: {
          created_at?: string
          domain_id?: string
          fahrzeug_id?: string
          id?: string
          km_stand?: number
          notiert_am?: string
          notiert_von?: string | null
          notiert_von_name?: string | null
          notizen?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fuhrpark_km_log_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuhrpark_km_log_fahrzeug_id_fkey"
            columns: ["fahrzeug_id"]
            isOneToOne: false
            referencedRelation: "fuhrpark_fahrzeuge"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuhrpark_km_log_notiert_von_fkey"
            columns: ["notiert_von"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      fuhrpark_schaeden: {
        Row: {
          beschreibung: string
          created_at: string
          domain_id: string
          fahrzeug_id: string
          gemeldet_am: string
          gemeldet_von: string | null
          gemeldet_von_name: string | null
          id: string
          kosten: number | null
          marker_seite: string | null
          marker_x: number | null
          marker_y: number | null
          notizen: string | null
          schwere: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          beschreibung: string
          created_at?: string
          domain_id: string
          fahrzeug_id: string
          gemeldet_am?: string
          gemeldet_von?: string | null
          gemeldet_von_name?: string | null
          id?: string
          kosten?: number | null
          marker_seite?: string | null
          marker_x?: number | null
          marker_y?: number | null
          notizen?: string | null
          schwere?: string
          status?: string
          updated_at?: string
        }
        Update: {
          beschreibung?: string
          created_at?: string
          domain_id?: string
          fahrzeug_id?: string
          gemeldet_am?: string
          gemeldet_von?: string | null
          gemeldet_von_name?: string | null
          id?: string
          kosten?: number | null
          marker_seite?: string | null
          marker_x?: number | null
          marker_y?: number | null
          notizen?: string | null
          schwere?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fuhrpark_schaeden_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuhrpark_schaeden_fahrzeug_id_fkey"
            columns: ["fahrzeug_id"]
            isOneToOne: false
            referencedRelation: "fuhrpark_fahrzeuge"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuhrpark_schaeden_gemeldet_von_fkey"
            columns: ["gemeldet_von"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      fuhrpark_termine: {
        Row: {
          art: string
          beschreibung: string | null
          created_at: string
          domain_id: string
          erledigt_am: string | null
          erstellt_von: string | null
          erstellt_von_name: string | null
          faellig_am: string | null
          fahrzeug_id: string
          id: string
          km_stand: number | null
          kosten: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          art?: string
          beschreibung?: string | null
          created_at?: string
          domain_id: string
          erledigt_am?: string | null
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          faellig_am?: string | null
          fahrzeug_id: string
          id?: string
          km_stand?: number | null
          kosten?: number | null
          updated_at?: string
        }
        Update: {
          art?: string
          beschreibung?: string | null
          created_at?: string
          domain_id?: string
          erledigt_am?: string | null
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          faellig_am?: string | null
          fahrzeug_id?: string
          id?: string
          km_stand?: number | null
          kosten?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fuhrpark_termine_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuhrpark_termine_erstellt_von_fkey"
            columns: ["erstellt_von"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fuhrpark_termine_fahrzeug_id_fkey"
            columns: ["fahrzeug_id"]
            isOneToOne: false
            referencedRelation: "fuhrpark_fahrzeuge"
            referencedColumns: ["id"]
          },
        ]
      }
      hausnotruf_abrechnung_log: {
        Row: {
          domain_id: string
          einsatz_count: number
          error_message: string | null
          id: string
          period_month: string
          provider_key: string
          recipient_email: string
          sent_at: string
          sent_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          domain_id: string
          einsatz_count?: number
          error_message?: string | null
          id?: string
          period_month: string
          provider_key: string
          recipient_email: string
          sent_at?: string
          sent_by?: string | null
          status?: string
        }
        Update: {
          domain_id?: string
          einsatz_count?: number
          error_message?: string | null
          id?: string
          period_month?: string
          provider_key?: string
          recipient_email?: string
          sent_at?: string
          sent_by?: string | null
          status?: string
        }
        Relationships: []
      }
      hausnotruf_provider_settings: {
        Row: {
          domain_id: string
          provider_key: string
          recipient_email: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          domain_id: string
          provider_key: string
          recipient_email?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          domain_id?: string
          provider_key?: string
          recipient_email?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      intervention_allowlist: {
        Row: {
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          partner_domain_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          partner_domain_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          partner_domain_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "intervention_allowlist_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intervention_allowlist_partner_domain_id_fkey"
            columns: ["partner_domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      intervention_partners: {
        Row: {
          aktiv: boolean
          created_at: string
          display_name: string
          domain_id: string
          id: string
          kontakt_email: string | null
          kontakt_telefon: string | null
          notiz: string | null
          partner_domain_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          created_at?: string
          display_name: string
          domain_id: string
          id?: string
          kontakt_email?: string | null
          kontakt_telefon?: string | null
          notiz?: string | null
          partner_domain_id: string
          updated_at?: string
        }
        Update: {
          aktiv?: boolean
          created_at?: string
          display_name?: string
          domain_id?: string
          id?: string
          kontakt_email?: string | null
          kontakt_telefon?: string | null
          notiz?: string | null
          partner_domain_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "intervention_partners_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intervention_partners_partner_domain_id_fkey"
            columns: ["partner_domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      intrahub_posts: {
        Row: {
          attachments: NonNullable<Json>
          content: string
          created_at: string
          created_by: string
          domain_id: string
          id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          content?: string
          created_at?: string
          created_by: string
          domain_id: string
          id?: string
          title: string
          updated_at?: string
        }
        Update: {
          attachments?: NonNullable<Json>
          content?: string
          created_at?: string
          created_by?: string
          domain_id?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      kleidung_artikel: {
        Row: {
          created_at: string
          domain_id: string
          groessen: string | null
          id: string
          kategorie: string
          name: string
          notizen: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain_id: string
          groessen?: string | null
          id?: string
          kategorie?: string
          name: string
          notizen?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          domain_id?: string
          groessen?: string | null
          id?: string
          kategorie?: string
          name?: string
          notizen?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "kleidung_artikel_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      kleidung_ausgaben: {
        Row: {
          artikel_id: string
          ausgegeben_am: string
          created_at: string
          domain_id: string
          groesse: string | null
          id: string
          mitarbeiter_id: string
          notizen: string | null
          rueckgabe_faellig: string | null
          rueckgabe_zustand: string | null
          updated_at: string
          zurueckgegeben_am: string | null
          zustand: string
        }
        ComputedFields: never
        Insert: {
          artikel_id: string
          ausgegeben_am?: string
          created_at?: string
          domain_id: string
          groesse?: string | null
          id?: string
          mitarbeiter_id: string
          notizen?: string | null
          rueckgabe_faellig?: string | null
          rueckgabe_zustand?: string | null
          updated_at?: string
          zurueckgegeben_am?: string | null
          zustand?: string
        }
        Update: {
          artikel_id?: string
          ausgegeben_am?: string
          created_at?: string
          domain_id?: string
          groesse?: string | null
          id?: string
          mitarbeiter_id?: string
          notizen?: string | null
          rueckgabe_faellig?: string | null
          rueckgabe_zustand?: string | null
          updated_at?: string
          zurueckgegeben_am?: string | null
          zustand?: string
        }
        Relationships: [
          {
            foreignKeyName: "kleidung_ausgaben_artikel_id_fkey"
            columns: ["artikel_id"]
            isOneToOne: false
            referencedRelation: "kleidung_artikel"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kleidung_ausgaben_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kleidung_ausgaben_mitarbeiter_id_fkey"
            columns: ["mitarbeiter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      kunden_notizen: {
        Row: {
          address: string | null
          anlagen_nr: string | null
          created_at: string
          created_by: string
          domain_id: string
          einsatz_id: string | null
          id: string
          key_number: string | null
          kunden_name: string | null
          teilnehmer_id: string | null
          text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          anlagen_nr?: string | null
          created_at?: string
          created_by?: string
          domain_id: string
          einsatz_id?: string | null
          id?: string
          key_number?: string | null
          kunden_name?: string | null
          teilnehmer_id?: string | null
          text: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          anlagen_nr?: string | null
          created_at?: string
          created_by?: string
          domain_id?: string
          einsatz_id?: string | null
          id?: string
          key_number?: string | null
          kunden_name?: string | null
          teilnehmer_id?: string | null
          text?: string
          updated_at?: string
        }
        Relationships: []
      }
      lager_admins: {
        Row: {
          created_at: string
          domain_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          domain_id?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      lager_artikel: {
        Row: {
          aktiv: boolean
          alarm_email: string | null
          barcode: string
          barcode_generiert: boolean
          beschreibung: string | null
          bestand: number
          bezeichnung: string
          created_at: string
          domain_id: string
          einheit: string
          id: string
          kategorie: string
          lagerort: string | null
          last_alert_at: string | null
          mindestbestand: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          alarm_email?: string | null
          barcode: string
          barcode_generiert?: boolean
          beschreibung?: string | null
          bestand?: number
          bezeichnung: string
          created_at?: string
          domain_id: string
          einheit?: string
          id?: string
          kategorie?: string
          lagerort?: string | null
          last_alert_at?: string | null
          mindestbestand?: number
          updated_at?: string
        }
        Update: {
          aktiv?: boolean
          alarm_email?: string | null
          barcode?: string
          barcode_generiert?: boolean
          beschreibung?: string | null
          bestand?: number
          bezeichnung?: string
          created_at?: string
          domain_id?: string
          einheit?: string
          id?: string
          kategorie?: string
          lagerort?: string | null
          last_alert_at?: string | null
          mindestbestand?: number
          updated_at?: string
        }
        Relationships: []
      }
      lager_buchungen: {
        Row: {
          artikel_id: string
          bestand_nachher: number
          created_at: string
          domain_id: string
          id: string
          menge: number
          notiz: string | null
          person_id: string | null
          person_name: string | null
          richtung: string
          signatur: string | null
        }
        ComputedFields: never
        Insert: {
          artikel_id: string
          bestand_nachher?: number
          created_at?: string
          domain_id: string
          id?: string
          menge: number
          notiz?: string | null
          person_id?: string | null
          person_name?: string | null
          richtung: string
          signatur?: string | null
        }
        Update: {
          artikel_id?: string
          bestand_nachher?: number
          created_at?: string
          domain_id?: string
          id?: string
          menge?: number
          notiz?: string | null
          person_id?: string | null
          person_name?: string | null
          richtung?: string
          signatur?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lager_buchungen_artikel_id_fkey"
            columns: ["artikel_id"]
            isOneToOne: false
            referencedRelation: "lager_artikel"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lager_buchungen_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "lager_personen"
            referencedColumns: ["id"]
          },
        ]
      }
      lager_fahrzeuge: {
        Row: {
          aktiv: boolean
          bezeichnung: string | null
          code: string
          created_at: string
          domain_id: string
          fahrer: string | null
          id: string
          kennzeichen: string
          notiz: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          bezeichnung?: string | null
          code: string
          created_at?: string
          domain_id: string
          fahrer?: string | null
          id?: string
          kennzeichen: string
          notiz?: string | null
          updated_at?: string
        }
        Update: {
          aktiv?: boolean
          bezeichnung?: string | null
          code?: string
          created_at?: string
          domain_id?: string
          fahrer?: string | null
          id?: string
          kennzeichen?: string
          notiz?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      lager_personen: {
        Row: {
          aktiv: boolean
          created_at: string
          domain_id: string
          id: string
          last_login_at: string | null
          name: string
          notiz: string | null
          personalnummer: string | null
          rolle: string
          transponder_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          created_at?: string
          domain_id: string
          id?: string
          last_login_at?: string | null
          name: string
          notiz?: string | null
          personalnummer?: string | null
          rolle?: string
          transponder_id: string
          updated_at?: string
        }
        Update: {
          aktiv?: boolean
          created_at?: string
          domain_id?: string
          id?: string
          last_login_at?: string | null
          name?: string
          notiz?: string | null
          personalnummer?: string | null
          rolle?: string
          transponder_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      lager_settings: {
        Row: {
          alarm_aktiv: boolean
          alarm_email: string | null
          created_at: string
          domain_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alarm_aktiv?: boolean
          alarm_email?: string | null
          created_at?: string
          domain_id: string
          updated_at?: string
        }
        Update: {
          alarm_aktiv?: boolean
          alarm_email?: string | null
          created_at?: string
          domain_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      licenses: {
        Row: {
          created_at: string
          domain_id: string
          id: string
          license_key: string
          max_users: number | null
          notes: string | null
          status: string
          updated_at: string
          valid_from: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain_id: string
          id?: string
          license_key: string
          max_users?: number | null
          notes?: string | null
          status?: string
          updated_at?: string
          valid_from?: string
          valid_until?: string | null
        }
        Update: {
          created_at?: string
          domain_id?: string
          id?: string
          license_key?: string
          max_users?: number | null
          notes?: string | null
          status?: string
          updated_at?: string
          valid_from?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "licenses_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      nutzer_aktivitaet: {
        Row: {
          aktion: string
          created_at: string
          domain_id: string | null
          id: string
          seite: string
          user_id: string
          user_name: string | null
          ziel: string | null
        }
        ComputedFields: never
        Insert: {
          aktion: string
          created_at?: string
          domain_id?: string | null
          id?: string
          seite: string
          user_id?: string
          user_name?: string | null
          ziel?: string | null
        }
        Update: {
          aktion?: string
          created_at?: string
          domain_id?: string | null
          id?: string
          seite?: string
          user_id?: string
          user_name?: string | null
          ziel?: string | null
        }
        Relationships: []
      }
      objekt_dossiers: {
        Row: {
          address: string | null
          aktualisiert_von: string | null
          alarm_plan: string | null
          anfahrt: string | null
          anlagen_nr: string | null
          created_at: string
          domain_id: string
          erstellt_von: string | null
          erstellt_von_name: string | null
          fahrer_sichtbar: boolean
          gefahren: string | null
          id: string
          key_number: string | null
          kunden_name: string
          notiz: string | null
          oeffnungszeiten: string | null
          parken: string | null
          schluessel: string | null
          technik: string | null
          teilnehmer_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          aktualisiert_von?: string | null
          alarm_plan?: string | null
          anfahrt?: string | null
          anlagen_nr?: string | null
          created_at?: string
          domain_id: string
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          fahrer_sichtbar?: boolean
          gefahren?: string | null
          id?: string
          key_number?: string | null
          kunden_name: string
          notiz?: string | null
          oeffnungszeiten?: string | null
          parken?: string | null
          schluessel?: string | null
          technik?: string | null
          teilnehmer_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          aktualisiert_von?: string | null
          alarm_plan?: string | null
          anfahrt?: string | null
          anlagen_nr?: string | null
          created_at?: string
          domain_id?: string
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          fahrer_sichtbar?: boolean
          gefahren?: string | null
          id?: string
          key_number?: string | null
          kunden_name?: string
          notiz?: string | null
          oeffnungszeiten?: string | null
          parken?: string | null
          schluessel?: string | null
          technik?: string | null
          teilnehmer_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      objekt_kontakte: {
        Row: {
          aktiv: boolean
          created_at: string
          domain_id: string
          dossier_id: string
          id: string
          name: string
          notiz: string | null
          prioritaet: number
          rolle: string | null
          telefon: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          created_at?: string
          domain_id: string
          dossier_id: string
          id?: string
          name: string
          notiz?: string | null
          prioritaet?: number
          rolle?: string | null
          telefon: string
        }
        Update: {
          aktiv?: boolean
          created_at?: string
          domain_id?: string
          dossier_id?: string
          id?: string
          name?: string
          notiz?: string | null
          prioritaet?: number
          rolle?: string | null
          telefon?: string
        }
        Relationships: [
          {
            foreignKeyName: "objekt_kontakte_dossier_id_fkey"
            columns: ["dossier_id"]
            isOneToOne: false
            referencedRelation: "objekt_dossiers"
            referencedColumns: ["id"]
          },
        ]
      }
      owks_bestreifungen: {
        Row: {
          created_at: string
          created_by: string | null
          datum: string
          domain_id: string
          durchgaenge_ist: number
          durchgaenge_soll: number
          id: string
          notizen: string | null
          objekt_id: string | null
          plan_id: string | null
          rundgang_id: string
          status: Database["public"]["Enums"]["owks_bestreifung_status"]
          updated_at: string
          zeit_bis: string
          zeit_von: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          datum: string
          domain_id: string
          durchgaenge_ist?: number
          durchgaenge_soll?: number
          id?: string
          notizen?: string | null
          objekt_id?: string | null
          plan_id?: string | null
          rundgang_id: string
          status?: Database["public"]["Enums"]["owks_bestreifung_status"]
          updated_at?: string
          zeit_bis: string
          zeit_von: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          datum?: string
          domain_id?: string
          durchgaenge_ist?: number
          durchgaenge_soll?: number
          id?: string
          notizen?: string | null
          objekt_id?: string | null
          plan_id?: string | null
          rundgang_id?: string
          status?: Database["public"]["Enums"]["owks_bestreifung_status"]
          updated_at?: string
          zeit_bis?: string
          zeit_von?: string
        }
        Relationships: [
          {
            foreignKeyName: "owks_bestreifungen_objekt_id_fkey"
            columns: ["objekt_id"]
            isOneToOne: false
            referencedRelation: "owks_objekte"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "owks_bestreifungen_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "owks_bestreifungsplaene"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "owks_bestreifungen_rundgang_id_fkey"
            columns: ["rundgang_id"]
            isOneToOne: false
            referencedRelation: "owks_rundgaenge"
            referencedColumns: ["id"]
          },
        ]
      }
      owks_bestreifungsplaene: {
        Row: {
          aktiv: boolean
          created_at: string
          created_by: string | null
          domain_id: string
          durchgaenge: number
          ferien_modus: string
          gueltig_ab: string
          gueltig_bis: string | null
          id: string
          intervall_wochen: number
          manuell_buchen: boolean
          max_dauer_minuten: number | null
          min_dauer_minuten: number | null
          objekt_id: string | null
          reihenfolge_modus: Database["public"]["Enums"]["owks_reihenfolge_modus"]
          rundgang_id: string
          soll_zeit_bis: string | null
          soll_zeit_von: string | null
          unterschreitung_unzulaessig: boolean
          updated_at: string
          wochentage: number[]
          zeit_bis: string
          zeit_von: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id: string
          durchgaenge?: number
          ferien_modus?: string
          gueltig_ab?: string
          gueltig_bis?: string | null
          id?: string
          intervall_wochen?: number
          manuell_buchen?: boolean
          max_dauer_minuten?: number | null
          min_dauer_minuten?: number | null
          objekt_id?: string | null
          reihenfolge_modus?: Database["public"]["Enums"]["owks_reihenfolge_modus"]
          rundgang_id: string
          soll_zeit_bis?: string | null
          soll_zeit_von?: string | null
          unterschreitung_unzulaessig?: boolean
          updated_at?: string
          wochentage?: number[]
          zeit_bis?: string
          zeit_von?: string
        }
        Update: {
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id?: string
          durchgaenge?: number
          ferien_modus?: string
          gueltig_ab?: string
          gueltig_bis?: string | null
          id?: string
          intervall_wochen?: number
          manuell_buchen?: boolean
          max_dauer_minuten?: number | null
          min_dauer_minuten?: number | null
          objekt_id?: string | null
          reihenfolge_modus?: Database["public"]["Enums"]["owks_reihenfolge_modus"]
          rundgang_id?: string
          soll_zeit_bis?: string | null
          soll_zeit_von?: string | null
          unterschreitung_unzulaessig?: boolean
          updated_at?: string
          wochentage?: number[]
          zeit_bis?: string
          zeit_von?: string
        }
        Relationships: [
          {
            foreignKeyName: "owks_bestreifungsplaene_objekt_id_fkey"
            columns: ["objekt_id"]
            isOneToOne: false
            referencedRelation: "owks_objekte"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "owks_bestreifungsplaene_rundgang_id_fkey"
            columns: ["rundgang_id"]
            isOneToOne: false
            referencedRelation: "owks_rundgaenge"
            referencedColumns: ["id"]
          },
        ]
      }
      owks_durchgaenge: {
        Row: {
          bestreifung_id: string
          created_at: string
          domain_id: string
          ende_at: string | null
          fahrer_id: string | null
          id: string
          nummer: number
          start_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bestreifung_id: string
          created_at?: string
          domain_id: string
          ende_at?: string | null
          fahrer_id?: string | null
          id?: string
          nummer?: number
          start_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          bestreifung_id?: string
          created_at?: string
          domain_id?: string
          ende_at?: string | null
          fahrer_id?: string | null
          id?: string
          nummer?: number
          start_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "owks_durchgaenge_bestreifung_id_fkey"
            columns: ["bestreifung_id"]
            isOneToOne: false
            referencedRelation: "owks_bestreifungen"
            referencedColumns: ["id"]
          },
        ]
      }
      owks_ereignisse: {
        Row: {
          beschreibung: string | null
          bestreifung_id: string | null
          created_at: string
          created_by: string | null
          domain_id: string
          durchgang_id: string | null
          foto_url: string | null
          id: string
          kontrollpunkt_id: string | null
          titel: string
          typ: Database["public"]["Enums"]["owks_ereignis_typ"]
        }
        ComputedFields: never
        Insert: {
          beschreibung?: string | null
          bestreifung_id?: string | null
          created_at?: string
          created_by?: string | null
          domain_id: string
          durchgang_id?: string | null
          foto_url?: string | null
          id?: string
          kontrollpunkt_id?: string | null
          titel: string
          typ?: Database["public"]["Enums"]["owks_ereignis_typ"]
        }
        Update: {
          beschreibung?: string | null
          bestreifung_id?: string | null
          created_at?: string
          created_by?: string | null
          domain_id?: string
          durchgang_id?: string | null
          foto_url?: string | null
          id?: string
          kontrollpunkt_id?: string | null
          titel?: string
          typ?: Database["public"]["Enums"]["owks_ereignis_typ"]
        }
        Relationships: [
          {
            foreignKeyName: "owks_ereignisse_bestreifung_id_fkey"
            columns: ["bestreifung_id"]
            isOneToOne: false
            referencedRelation: "owks_bestreifungen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "owks_ereignisse_durchgang_id_fkey"
            columns: ["durchgang_id"]
            isOneToOne: false
            referencedRelation: "owks_durchgaenge"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "owks_ereignisse_kontrollpunkt_id_fkey"
            columns: ["kontrollpunkt_id"]
            isOneToOne: false
            referencedRelation: "owks_kontrollpunkte"
            referencedColumns: ["id"]
          },
        ]
      }
      owks_kontrollpunkte: {
        Row: {
          aktiv: boolean
          bezeichnung: string
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          lat: number | null
          lng: number | null
          nfc_tag_typ: Database["public"]["Enums"]["owks_tag_typ"]
          nfc_uid: string | null
          notizen: string | null
          objekt_id: string | null
          raum: string | null
          reihenfolge: number
          rundgang_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          bezeichnung: string
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          lat?: number | null
          lng?: number | null
          nfc_tag_typ?: Database["public"]["Enums"]["owks_tag_typ"]
          nfc_uid?: string | null
          notizen?: string | null
          objekt_id?: string | null
          raum?: string | null
          reihenfolge?: number
          rundgang_id: string
          updated_at?: string
        }
        Update: {
          aktiv?: boolean
          bezeichnung?: string
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          lat?: number | null
          lng?: number | null
          nfc_tag_typ?: Database["public"]["Enums"]["owks_tag_typ"]
          nfc_uid?: string | null
          notizen?: string | null
          objekt_id?: string | null
          raum?: string | null
          reihenfolge?: number
          rundgang_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "owks_kontrollpunkte_objekt_id_fkey"
            columns: ["objekt_id"]
            isOneToOne: false
            referencedRelation: "owks_objekte"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "owks_kontrollpunkte_rundgang_id_fkey"
            columns: ["rundgang_id"]
            isOneToOne: false
            referencedRelation: "owks_rundgaenge"
            referencedColumns: ["id"]
          },
        ]
      }
      owks_objekte: {
        Row: {
          adresse: string | null
          aktiv: boolean
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          kunden_id: string | null
          kunden_name: string | null
          lat: number | null
          lng: number | null
          name: string
          notizen: string | null
          ort: string | null
          plz: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adresse?: string | null
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          kunden_id?: string | null
          kunden_name?: string | null
          lat?: number | null
          lng?: number | null
          name: string
          notizen?: string | null
          ort?: string | null
          plz?: string | null
          updated_at?: string
        }
        Update: {
          adresse?: string | null
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          kunden_id?: string | null
          kunden_name?: string | null
          lat?: number | null
          lng?: number | null
          name?: string
          notizen?: string | null
          ort?: string | null
          plz?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      owks_rundgaenge: {
        Row: {
          aktiv: boolean
          beschreibung: string | null
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          name: string
          objekt_id: string | null
          rundgang_nr: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          beschreibung?: string | null
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          name: string
          objekt_id?: string | null
          rundgang_nr?: string | null
          updated_at?: string
        }
        Update: {
          aktiv?: boolean
          beschreibung?: string | null
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          name?: string
          objekt_id?: string | null
          rundgang_nr?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "owks_rundgaenge_objekt_id_fkey"
            columns: ["objekt_id"]
            isOneToOne: false
            referencedRelation: "owks_objekte"
            referencedColumns: ["id"]
          },
        ]
      }
      owks_scans: {
        Row: {
          created_at: string
          domain_id: string
          durchgang_id: string
          fahrer_id: string | null
          gescannt_at: string
          id: string
          kontrollpunkt_id: string | null
          lat: number | null
          lng: number | null
          nfc_uid: string | null
          notiz: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain_id: string
          durchgang_id: string
          fahrer_id?: string | null
          gescannt_at?: string
          id?: string
          kontrollpunkt_id?: string | null
          lat?: number | null
          lng?: number | null
          nfc_uid?: string | null
          notiz?: string | null
        }
        Update: {
          created_at?: string
          domain_id?: string
          durchgang_id?: string
          fahrer_id?: string | null
          gescannt_at?: string
          id?: string
          kontrollpunkt_id?: string | null
          lat?: number | null
          lng?: number | null
          nfc_uid?: string | null
          notiz?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "owks_scans_durchgang_id_fkey"
            columns: ["durchgang_id"]
            isOneToOne: false
            referencedRelation: "owks_durchgaenge"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "owks_scans_kontrollpunkt_id_fkey"
            columns: ["kontrollpunkt_id"]
            isOneToOne: false
            referencedRelation: "owks_kontrollpunkte"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_email_settings: {
        Row: {
          api_key: string | null
          from_email: string | null
          from_name: string | null
          id: boolean
          mailgun_domain: string | null
          mailgun_region: string | null
          provider: string
          smtp_host: string | null
          smtp_password: string | null
          smtp_port: number | null
          smtp_secure: string | null
          smtp_username: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          from_email?: string | null
          from_name?: string | null
          id?: boolean
          mailgun_domain?: string | null
          mailgun_region?: string | null
          provider?: string
          smtp_host?: string | null
          smtp_password?: string | null
          smtp_port?: number | null
          smtp_secure?: string | null
          smtp_username?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          api_key?: string | null
          from_email?: string | null
          from_name?: string | null
          id?: boolean
          mailgun_domain?: string | null
          mailgun_region?: string | null
          provider?: string
          smtp_host?: string | null
          smtp_password?: string | null
          smtp_port?: number | null
          smtp_secure?: string | null
          smtp_username?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      platform_settings: {
        Row: {
          current_version: string
          id: number
          updated_at: string
          updated_by: string | null
          wartung_aktiv: boolean
          wartung_farbe: string
          wartung_nachricht: string | null
        }
        ComputedFields: never
        Insert: {
          current_version?: string
          id?: number
          updated_at?: string
          updated_by?: string | null
          wartung_aktiv?: boolean
          wartung_farbe?: string
          wartung_nachricht?: string | null
        }
        Update: {
          current_version?: string
          id?: number
          updated_at?: string
          updated_by?: string | null
          wartung_aktiv?: boolean
          wartung_farbe?: string
          wartung_nachricht?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          dienst_telefon_id: string | null
          display_name: string | null
          domain_id: string | null
          einsatz_selectable: boolean
          id: string
          onboarding_completed_at: string | null
          onboarding_demo_mode: boolean
          push_einsaetze: boolean
          schicht_name: string | null
          telefon: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          dienst_telefon_id?: string | null
          display_name?: string | null
          domain_id?: string | null
          einsatz_selectable?: boolean
          id: string
          onboarding_completed_at?: string | null
          onboarding_demo_mode?: boolean
          push_einsaetze?: boolean
          schicht_name?: string | null
          telefon?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          dienst_telefon_id?: string | null
          display_name?: string | null
          domain_id?: string | null
          einsatz_selectable?: boolean
          id?: string
          onboarding_completed_at?: string | null
          onboarding_demo_mode?: boolean
          push_einsaetze?: boolean
          schicht_name?: string | null
          telefon?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_dienst_telefon_id_fkey"
            columns: ["dienst_telefon_id"]
            isOneToOne: false
            referencedRelation: "dienst_telefone"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          domain_id: string | null
          endpoint: string
          id: string
          p256dh: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          domain_id?: string | null
          endpoint: string
          id?: string
          p256dh: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          domain_id?: string | null
          endpoint?: string
          id?: string
          p256dh?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_subscriptions_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      rohrservice_berichte: {
        Row: {
          anrufer_adresse: string | null
          anrufer_firma: string | null
          anrufer_name: string | null
          anrufer_telefon: string | null
          bericht_nr: number
          created_at: string
          created_by: string | null
          diensthabender_alarmzentrale: string | null
          domain_id: string
          id: string
          is_demo: boolean
          mieter_name: string | null
          mieter_ort: string | null
          mieter_strasse: string | null
          mieter_telefon: string | null
          monteur_rueckmeldung: string | null
          monteur_weitergabe: string | null
          rechnung_adresse: string | null
          rechnung_name: string | null
          rechnung_telefon: string | null
          stoerungsart: string | null
          updated_at: string
          versendet: boolean
          versendet_am: string | null
          versendet_an: string | null
          weiterleitung: string | null
          zeit_kundenanruf: string | null
          zeit_rueckmeldung: string | null
          zeit_weitergabe: string | null
        }
        ComputedFields: never
        Insert: {
          anrufer_adresse?: string | null
          anrufer_firma?: string | null
          anrufer_name?: string | null
          anrufer_telefon?: string | null
          bericht_nr?: number
          created_at?: string
          created_by?: string | null
          diensthabender_alarmzentrale?: string | null
          domain_id: string
          id?: string
          is_demo?: boolean
          mieter_name?: string | null
          mieter_ort?: string | null
          mieter_strasse?: string | null
          mieter_telefon?: string | null
          monteur_rueckmeldung?: string | null
          monteur_weitergabe?: string | null
          rechnung_adresse?: string | null
          rechnung_name?: string | null
          rechnung_telefon?: string | null
          stoerungsart?: string | null
          updated_at?: string
          versendet?: boolean
          versendet_am?: string | null
          versendet_an?: string | null
          weiterleitung?: string | null
          zeit_kundenanruf?: string | null
          zeit_rueckmeldung?: string | null
          zeit_weitergabe?: string | null
        }
        Update: {
          anrufer_adresse?: string | null
          anrufer_firma?: string | null
          anrufer_name?: string | null
          anrufer_telefon?: string | null
          bericht_nr?: number
          created_at?: string
          created_by?: string | null
          diensthabender_alarmzentrale?: string | null
          domain_id?: string
          id?: string
          is_demo?: boolean
          mieter_name?: string | null
          mieter_ort?: string | null
          mieter_strasse?: string | null
          mieter_telefon?: string | null
          monteur_rueckmeldung?: string | null
          monteur_weitergabe?: string | null
          rechnung_adresse?: string | null
          rechnung_name?: string | null
          rechnung_telefon?: string | null
          stoerungsart?: string | null
          updated_at?: string
          versendet?: boolean
          versendet_am?: string | null
          versendet_an?: string | null
          weiterleitung?: string | null
          zeit_kundenanruf?: string | null
          zeit_rueckmeldung?: string | null
          zeit_weitergabe?: string | null
        }
        Relationships: []
      }
      rohrservice_mitarbeiter: {
        Row: {
          aktiv: boolean
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          name: string
          telefon_1: string | null
          telefon_2: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          name: string
          telefon_1?: string | null
          telefon_2?: string | null
          updated_at?: string
        }
        Update: {
          aktiv?: boolean
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          name?: string
          telefon_1?: string | null
          telefon_2?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rohrservice_notdienst: {
        Row: {
          bis: string
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          mitarbeiter_id: string
          updated_at: string
          von: string
        }
        ComputedFields: never
        Insert: {
          bis: string
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          mitarbeiter_id: string
          updated_at?: string
          von: string
        }
        Update: {
          bis?: string
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          mitarbeiter_id?: string
          updated_at?: string
          von?: string
        }
        Relationships: [
          {
            foreignKeyName: "rohrservice_notdienst_mitarbeiter_id_fkey"
            columns: ["mitarbeiter_id"]
            isOneToOne: false
            referencedRelation: "rohrservice_mitarbeiter"
            referencedColumns: ["id"]
          },
        ]
      }
      rohrservice_notiz_dateien: {
        Row: {
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          label: string
          mime_type: string | null
          size_bytes: number | null
          sort_order: number
          storage_path: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          label: string
          mime_type?: string | null
          size_bytes?: number | null
          sort_order?: number
          storage_path: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          label?: string
          mime_type?: string | null
          size_bytes?: number | null
          sort_order?: number
          storage_path?: string
          updated_at?: string
        }
        Relationships: []
      }
      schluessel_bestand: {
        Row: {
          address: string | null
          aktiv: boolean
          anzahl_soll: number
          bezeichnung: string | null
          created_at: string
          created_by: string | null
          domain_id: string
          fach: string | null
          id: string
          kategorie: string
          key_number: string
          kunden_name: string | null
          label_code: string | null
          notiz: string | null
          objekt: string | null
          schrank: string | null
          updated_at: string
          zustand: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          aktiv?: boolean
          anzahl_soll?: number
          bezeichnung?: string | null
          created_at?: string
          created_by?: string | null
          domain_id: string
          fach?: string | null
          id?: string
          kategorie?: string
          key_number: string
          kunden_name?: string | null
          label_code?: string | null
          notiz?: string | null
          objekt?: string | null
          schrank?: string | null
          updated_at?: string
          zustand?: string
        }
        Update: {
          address?: string | null
          aktiv?: boolean
          anzahl_soll?: number
          bezeichnung?: string | null
          created_at?: string
          created_by?: string | null
          domain_id?: string
          fach?: string | null
          id?: string
          kategorie?: string
          key_number?: string
          kunden_name?: string | null
          label_code?: string | null
          notiz?: string | null
          objekt?: string | null
          schrank?: string | null
          updated_at?: string
          zustand?: string
        }
        Relationships: []
      }
      schluessel_buch: {
        Row: {
          address: string | null
          ausgegeben_at: string
          ausgegeben_by: string
          created_at: string
          domain_id: string
          einsatz_id: string | null
          id: string
          is_demo: boolean
          key_number: string
          kunden_name: string | null
          notiz: string | null
          rueckgabe_angefragt_at: string | null
          rueckgabe_angefragt_by: string | null
          status: Database["public"]["Enums"]["schluessel_status"]
          traeger_name: string
          traeger_user_id: string | null
          uebernommen_at: string | null
          uebernommen_by: string | null
          updated_at: string
          zurueck_at: string | null
          zurueck_by: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          ausgegeben_at?: string
          ausgegeben_by: string
          created_at?: string
          domain_id: string
          einsatz_id?: string | null
          id?: string
          is_demo?: boolean
          key_number: string
          kunden_name?: string | null
          notiz?: string | null
          rueckgabe_angefragt_at?: string | null
          rueckgabe_angefragt_by?: string | null
          status?: Database["public"]["Enums"]["schluessel_status"]
          traeger_name: string
          traeger_user_id?: string | null
          uebernommen_at?: string | null
          uebernommen_by?: string | null
          updated_at?: string
          zurueck_at?: string | null
          zurueck_by?: string | null
        }
        Update: {
          address?: string | null
          ausgegeben_at?: string
          ausgegeben_by?: string
          created_at?: string
          domain_id?: string
          einsatz_id?: string | null
          id?: string
          is_demo?: boolean
          key_number?: string
          kunden_name?: string | null
          notiz?: string | null
          rueckgabe_angefragt_at?: string | null
          rueckgabe_angefragt_by?: string | null
          status?: Database["public"]["Enums"]["schluessel_status"]
          traeger_name?: string
          traeger_user_id?: string | null
          uebernommen_at?: string | null
          uebernommen_by?: string | null
          updated_at?: string
          zurueck_at?: string | null
          zurueck_by?: string | null
        }
        Relationships: []
      }
      schluessel_inventur_positionen: {
        Row: {
          anzahl_ist: number | null
          anzahl_soll: number
          bestand_id: string | null
          created_at: string
          domain_id: string
          ergebnis: string
          geprueft_at: string | null
          geprueft_von: string | null
          id: string
          inventur_id: string
          kategorie: string
          key_number: string
          kunden_name: string | null
          notiz: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anzahl_ist?: number | null
          anzahl_soll?: number
          bestand_id?: string | null
          created_at?: string
          domain_id: string
          ergebnis?: string
          geprueft_at?: string | null
          geprueft_von?: string | null
          id?: string
          inventur_id: string
          kategorie: string
          key_number: string
          kunden_name?: string | null
          notiz?: string | null
          updated_at?: string
        }
        Update: {
          anzahl_ist?: number | null
          anzahl_soll?: number
          bestand_id?: string | null
          created_at?: string
          domain_id?: string
          ergebnis?: string
          geprueft_at?: string | null
          geprueft_von?: string | null
          id?: string
          inventur_id?: string
          kategorie?: string
          key_number?: string
          kunden_name?: string | null
          notiz?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "schluessel_inventur_positionen_bestand_id_fkey"
            columns: ["bestand_id"]
            isOneToOne: false
            referencedRelation: "schluessel_bestand"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schluessel_inventur_positionen_inventur_id_fkey"
            columns: ["inventur_id"]
            isOneToOne: false
            referencedRelation: "schluessel_inventuren"
            referencedColumns: ["id"]
          },
        ]
      }
      schluessel_inventuren: {
        Row: {
          abgeschlossen_at: string | null
          created_at: string
          domain_id: string
          gestartet_at: string
          gestartet_von: string | null
          id: string
          notiz: string | null
          status: string
          titel: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abgeschlossen_at?: string | null
          created_at?: string
          domain_id: string
          gestartet_at?: string
          gestartet_von?: string | null
          id?: string
          notiz?: string | null
          status?: string
          titel: string
          updated_at?: string
        }
        Update: {
          abgeschlossen_at?: string | null
          created_at?: string
          domain_id?: string
          gestartet_at?: string
          gestartet_von?: string | null
          id?: string
          notiz?: string | null
          status?: string
          titel?: string
          updated_at?: string
        }
        Relationships: []
      }
      schluesseluebergabe_protokolle: {
        Row: {
          created_at: string
          created_by: string | null
          domain_id: string
          id: string
          items: NonNullable<Json>
          kunden_name: string | null
          kunden_nr: string | null
          notiz: string | null
          ort: string | null
          protokoll_nr: number
          richtung: string
          signatur_an: string | null
          signatur_quelle: string | null
          signatur_von: string | null
          strasse: string | null
          uebergeben_an_name: string | null
          uebergeben_von_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          domain_id: string
          id?: string
          items?: NonNullable<Json>
          kunden_name?: string | null
          kunden_nr?: string | null
          notiz?: string | null
          ort?: string | null
          protokoll_nr: number
          richtung: string
          signatur_an?: string | null
          signatur_quelle?: string | null
          signatur_von?: string | null
          strasse?: string | null
          uebergeben_an_name?: string | null
          uebergeben_von_name?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          domain_id?: string
          id?: string
          items?: NonNullable<Json>
          kunden_name?: string | null
          kunden_nr?: string | null
          notiz?: string | null
          ort?: string | null
          protokoll_nr?: number
          richtung?: string
          signatur_an?: string | null
          signatur_quelle?: string | null
          signatur_von?: string | null
          strasse?: string | null
          uebergeben_an_name?: string | null
          uebergeben_von_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "schluesseluebergabe_protokolle_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      schluesseluebergabe_settings: {
        Row: {
          domain_id: string
          firmenname: string | null
          footer_adresse: string | null
          footer_kontakt: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          domain_id: string
          firmenname?: string | null
          footer_adresse?: string | null
          footer_kontakt?: string | null
          updated_at?: string
        }
        Update: {
          domain_id?: string
          firmenname?: string | null
          footer_adresse?: string | null
          footer_kontakt?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "schluesseluebergabe_settings_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: true
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      service_auftraege: {
        Row: {
          address: string | null
          beschreibung: string | null
          betreff: string
          created_at: string
          domain_id: string
          einsatz_id: string | null
          erledigt_am: string | null
          erstellt_von: string | null
          erstellt_von_name: string | null
          faellig_am: string | null
          id: string
          key_number: string | null
          kunden_name: string | null
          nummer: number
          prioritaet: string
          status: string
          teilnehmer_id: string | null
          typ: string
          updated_at: string
          zugewiesen_an: string | null
          zugewiesen_name: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          beschreibung?: string | null
          betreff: string
          created_at?: string
          domain_id: string
          einsatz_id?: string | null
          erledigt_am?: string | null
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          faellig_am?: string | null
          id?: string
          key_number?: string | null
          kunden_name?: string | null
          nummer: number
          prioritaet?: string
          status?: string
          teilnehmer_id?: string | null
          typ?: string
          updated_at?: string
          zugewiesen_an?: string | null
          zugewiesen_name?: string | null
        }
        Update: {
          address?: string | null
          beschreibung?: string | null
          betreff?: string
          created_at?: string
          domain_id?: string
          einsatz_id?: string | null
          erledigt_am?: string | null
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          faellig_am?: string | null
          id?: string
          key_number?: string | null
          kunden_name?: string | null
          nummer?: number
          prioritaet?: string
          status?: string
          teilnehmer_id?: string | null
          typ?: string
          updated_at?: string
          zugewiesen_an?: string | null
          zugewiesen_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_auftraege_einsatz_id_fkey"
            columns: ["einsatz_id"]
            isOneToOne: false
            referencedRelation: "einsaetze"
            referencedColumns: ["id"]
          },
        ]
      }
      service_notizen: {
        Row: {
          auftrag_id: string
          created_at: string
          domain_id: string
          erstellt_von: string | null
          erstellt_von_name: string | null
          id: string
          text: string
        }
        ComputedFields: never
        Insert: {
          auftrag_id: string
          created_at?: string
          domain_id: string
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          id?: string
          text: string
        }
        Update: {
          auftrag_id?: string
          created_at?: string
          domain_id?: string
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          id?: string
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_notizen_auftrag_id_fkey"
            columns: ["auftrag_id"]
            isOneToOne: false
            referencedRelation: "service_auftraege"
            referencedColumns: ["id"]
          },
        ]
      }
      superadmin_audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          target_id: string | null
          target_label: string | null
          target_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_id?: string | null
          target_label?: string | null
          target_type?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_id?: string | null
          target_label?: string | null
          target_type?: string | null
        }
        Relationships: []
      }
      superadmin_impersonation: {
        Row: {
          forced: boolean
          reason: string | null
          started_at: string
          superadmin_id: string
          target_domain_id: string
        }
        ComputedFields: never
        Insert: {
          forced?: boolean
          reason?: string | null
          started_at?: string
          superadmin_id: string
          target_domain_id: string
        }
        Update: {
          forced?: boolean
          reason?: string | null
          started_at?: string
          superadmin_id?: string
          target_domain_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "superadmin_impersonation_target_domain_id_fkey"
            columns: ["target_domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      support_ticket_messages: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          body: string
          created_at?: string
          id?: string
          ticket_id: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          created_at: string
          created_by: string
          description: string
          domain_id: string
          id: string
          last_message_at: string
          priority: Database["public"]["Enums"]["support_ticket_priority"]
          status: Database["public"]["Enums"]["support_ticket_status"]
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description: string
          domain_id: string
          id?: string
          last_message_at?: string
          priority?: Database["public"]["Enums"]["support_ticket_priority"]
          status?: Database["public"]["Enums"]["support_ticket_status"]
          subject: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string
          domain_id?: string
          id?: string
          last_message_at?: string
          priority?: Database["public"]["Enums"]["support_ticket_priority"]
          status?: Database["public"]["Enums"]["support_ticket_status"]
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      sync_jobs: {
        Row: {
          current_pass: number
          current_table: string | null
          error: string | null
          failed_count: number
          finished_at: string | null
          id: string
          logs: NonNullable<Json>
          processed_tables: number
          started_at: string
          started_by: string | null
          status: string
          tables: NonNullable<Json>
          target_url: string | null
          total_read: number
          total_tables: number
          total_written: number
        }
        ComputedFields: never
        Insert: {
          current_pass?: number
          current_table?: string | null
          error?: string | null
          failed_count?: number
          finished_at?: string | null
          id?: string
          logs?: NonNullable<Json>
          processed_tables?: number
          started_at?: string
          started_by?: string | null
          status?: string
          tables?: NonNullable<Json>
          target_url?: string | null
          total_read?: number
          total_tables?: number
          total_written?: number
        }
        Update: {
          current_pass?: number
          current_table?: string | null
          error?: string | null
          failed_count?: number
          finished_at?: string | null
          id?: string
          logs?: NonNullable<Json>
          processed_tables?: number
          started_at?: string
          started_by?: string | null
          status?: string
          tables?: NonNullable<Json>
          target_url?: string | null
          total_read?: number
          total_tables?: number
          total_written?: number
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          domain_id: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain_id?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          domain_id?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
        ]
      }
      user_tour_settings: {
        Row: {
          completed_at: string | null
          created_at: string
          domain_id: string
          enabled_steps: string[]
          tour_enabled: boolean
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          domain_id: string
          enabled_steps?: string[]
          tour_enabled?: boolean
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          domain_id?: string
          enabled_steps?: string[]
          tour_enabled?: boolean
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      vorkommnisse: {
        Row: {
          beschreibung: string
          created_at: string
          datei_id: string | null
          domain_id: string
          einsatz_id: string | null
          ereignis_am: string
          erledigt: boolean
          erstellt_von: string | null
          erstellt_von_name: string | null
          id: string
          titel: string
          typ: string
          updated_at: string
          wichtig: boolean
        }
        ComputedFields: never
        Insert: {
          beschreibung?: string
          created_at?: string
          datei_id?: string | null
          domain_id: string
          einsatz_id?: string | null
          ereignis_am?: string
          erledigt?: boolean
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          id?: string
          titel: string
          typ?: string
          updated_at?: string
          wichtig?: boolean
        }
        Update: {
          beschreibung?: string
          created_at?: string
          datei_id?: string | null
          domain_id?: string
          einsatz_id?: string | null
          ereignis_am?: string
          erledigt?: boolean
          erstellt_von?: string | null
          erstellt_von_name?: string | null
          id?: string
          titel?: string
          typ?: string
          updated_at?: string
          wichtig?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "vorkommnisse_datei_id_fkey"
            columns: ["datei_id"]
            isOneToOne: false
            referencedRelation: "dateien"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vorkommnisse_domain_id_fkey"
            columns: ["domain_id"]
            isOneToOne: false
            referencedRelation: "domains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vorkommnisse_einsatz_id_fkey"
            columns: ["einsatz_id"]
            isOneToOne: false
            referencedRelation: "einsaetze"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_access_conversation: { Args: { _conv_id: string }; Returns: boolean }
      cleanup_all_demo_for_domain: {
        Args: { _domain_id: string }
        Returns: undefined
      }
      current_effective_domain_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      current_user_domain_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      einsatz_is_shared_to_me: {
        Args: { _einsatz_id: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_or_create_dm: { Args: { _other_user: string }; Returns: string }
      get_or_create_domain_channel: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_or_create_zentrale_channel: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      has_active_license: { Args: { _domain_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_chat_participant: {
        Args: { _conversation_id: string; _user_id?: string }
        Returns: boolean
      }
      is_domain_admin: { Args: { _domain_id: string }; Returns: boolean }
      is_domain_service: { Args: { _domain_id: string }; Returns: boolean }
      is_lager_admin: { Args: { _domain_id: string }; Returns: boolean }
      is_superadmin: { Args: Record<PropertyKey, never>; Returns: boolean }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      next_schluessel_protokoll_nr: {
        Args: { _domain_id: string }
        Returns: number
      }
      next_service_nr: { Args: { _domain_id: string }; Returns: number }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      regenerate_support_pin: { Args: { _domain_id: string }; Returns: string }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      superadmin_cron_jobs: {
        Args: Record<PropertyKey, never>
        Returns: {
          active: boolean
          jobname: string
          last_end: string
          last_start: string
          last_status: string
          schedule: string
        }[]
      }
      superadmin_domain_stats: { Args: { _domain_id: string }; Returns: Json }
      superadmin_health: { Args: Record<PropertyKey, never>; Returns: Json }
      user_is_partner_fahrer: {
        Args: { _einsatz_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "dispatcher"
        | "fahrer"
        | "superadmin"
        | "user"
        | "service"
      einsatz_prioritaet: "niedrig" | "normal" | "hoch" | "kritisch"
      einsatz_status:
        | "entwurf"
        | "wartet_freigabe"
        | "freigegeben"
        | "abgelehnt"
        | "in_bearbeitung"
        | "abgeschlossen"
        | "storniert"
      erp_outbox_status: "pending" | "sent" | "failed"
      intervention_share_status:
        | "offen"
        | "angenommen"
        | "in_bearbeitung"
        | "abgeschlossen"
        | "abgelehnt"
      owks_bestreifung_status:
        | "geplant"
        | "aktiv"
        | "erledigt"
        | "versaeumt"
        | "storniert"
      owks_ereignis_typ:
        | "hinweis"
        | "warnung"
        | "vorfall"
        | "schaden"
        | "sonstige"
      owks_reihenfolge_modus: "ignorieren" | "warnen" | "strikt"
      owks_tag_typ:
        | "ntag213"
        | "ntag215"
        | "ntag216"
        | "mifare_classic"
        | "mifare_ultralight"
        | "desfire"
        | "sonstige"
      schluessel_status:
        | "ausgegeben"
        | "uebernommen"
        | "rueckgabe_offen"
        | "zurueck"
      support_ticket_priority: "low" | "normal" | "high"
      support_ticket_status: "open" | "in_progress" | "closed"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "dispatcher",
        "fahrer",
        "superadmin",
        "user",
        "service",
      ],
      einsatz_prioritaet: ["niedrig", "normal", "hoch", "kritisch"],
      einsatz_status: [
        "entwurf",
        "wartet_freigabe",
        "freigegeben",
        "abgelehnt",
        "in_bearbeitung",
        "abgeschlossen",
        "storniert",
      ],
      erp_outbox_status: ["pending", "sent", "failed"],
      intervention_share_status: [
        "offen",
        "angenommen",
        "in_bearbeitung",
        "abgeschlossen",
        "abgelehnt",
      ],
      owks_bestreifung_status: [
        "geplant",
        "aktiv",
        "erledigt",
        "versaeumt",
        "storniert",
      ],
      owks_ereignis_typ: [
        "hinweis",
        "warnung",
        "vorfall",
        "schaden",
        "sonstige",
      ],
      owks_reihenfolge_modus: ["ignorieren", "warnen", "strikt"],
      owks_tag_typ: [
        "ntag213",
        "ntag215",
        "ntag216",
        "mifare_classic",
        "mifare_ultralight",
        "desfire",
        "sonstige",
      ],
      schluessel_status: [
        "ausgegeben",
        "uebernommen",
        "rueckgabe_offen",
        "zurueck",
      ],
      support_ticket_priority: ["low", "normal", "high"],
      support_ticket_status: ["open", "in_progress", "closed"],
    },
  },
} as const
