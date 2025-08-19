#!/usr/bin/env python3
import argparse, json, sys, textwrap

def create_session(session_id):
    ns = f"lab-{session_id[:8]}"
    pod = f"pod-{session_id[:8]}"
    manifest = {
        'apiVersion':'v1',
        'kind':'Pod',
        'metadata':{'name':pod,'namespace':ns,'labels':{'app':'lab'}},
        'spec':{
            'containers':[{
                'name':'lab-container',
                'image':'ghcr.io/your-org/lab-images:latest',
                'args':['/bin/bash','-lc','while true; do sleep 3600; done']
            }]
        }
    }
    print(json.dumps({'namespace':ns,'pod_manifest':manifest}, indent=2))

def main():
    p = argparse.ArgumentParser()
    p.add_argument('action', choices=['create-session'])
    p.add_argument('--session-id', required=True)
    args = p.parse_args()
    if args.action == 'create-session':
        create_session(args.session_id)

if __name__=='__main__':
    main()
